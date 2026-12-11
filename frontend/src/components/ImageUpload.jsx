import { useState, useEffect } from "react";
import api from "../services/api";

const ImageUpload = () => {
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");
    const [uploadedImage, setUploadedImage] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // Generate image preview
    useEffect(() => {
        if (!image) {
            setPreview("");
            return;
        }

        const url = URL.createObjectURL(image);
        setPreview(url);

        return () => URL.revokeObjectURL(url);
    }, [image]);

    // Select image
    const handleImageChange = (e) => {
        const file = e.target.files[0];

        setError("");
        setMessage("");
        setUploadedImage("");
        setImage(null);

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {
            setError("Only JPG, PNG and WEBP images are allowed");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Image must be smaller than 5 MB");
            e.target.value = "";
            return;
        }

        setImage(file);
    };

    // Upload image
    const handleUpload = async (e) => {
        e.preventDefault();

        if (!image) {
            setError("Please select an image");
            return;
        }

        setLoading(true);
        setError("");
        setMessage("");

        const formData = new FormData();
        formData.append("image", image);

        try {
            const response = await api.post(
                "/upload",
                formData
            );

            setUploadedImage(
                `http://localhost:5000${response.data.imageUrl}`
            );

            setMessage("Image uploaded successfully");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Image upload failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="image-upload">
            <h2>Image Upload</h2>

            <p className="upload-subtitle">
                JPG / PNG / WEBP — MAX 5 MB
            </p>

            {error && (
                <p className="error-message">{error}</p>
            )}

            {message && (
                <p className="success-message">{message}</p>
            )}

            <form onSubmit={handleUpload}>
                <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageChange}
                    disabled={loading}
                    required
                />

                {preview && (
                    <div className="image-preview">
                        <h3>Image Preview</h3>
                        <img src={preview} alt="Selected preview" />
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading || !image}
                >
                    {loading ? "Uploading..." : "Upload Image"}
                </button>
            </form>

            {uploadedImage && (
                <div className="uploaded-image">
                    <h3>Uploaded Image</h3>

                    <img
                        src={uploadedImage}
                        alt="Uploaded file"
                    />

                    <a
                        href={uploadedImage}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View Full Image ↗
                    </a>
                </div>
            )}
        </section>
    );
};

export default ImageUpload;