import { useRef } from "react";

const Images = () => {
  const fileInputRef = useRef();

  const uploadFile = async () => {
    if (!fileInputRef.current.files.length) {
      alert("Please select a file first");
      return;
    }

    const formData = new FormData();
    formData.append("file", fileInputRef.current.files[0]);

    try {
      const res = await fetch("https://bc299d85802f36aa.mokky.dev/uploads", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error(`HTTP error: ${res.status}`);

      const json = await res.json();
      console.log("Success:", json);
    } catch (err) {
      console.error("Upload failed:", err);
    }
  };

  return (
    <div>
      <h2>Upload image</h2>
      <input ref={fileInputRef} type="file" />
      <button onClick={uploadFile}>Submit</button>
    </div>
  );
};

export default Images;
