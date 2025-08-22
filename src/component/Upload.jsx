/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import axios from "axios";
import { createClient } from "@supabase/supabase-js";
import { toast } from "react-toastify";


// const supabaseUrl = "https://fnyrmzrfenmdwxzygvlw.supabase.co"; 
// const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZueXJtenJmZW5tZHd4enlndmx3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ2NDQwOTUsImV4cCI6MjA3MDIyMDA5NX0.WH_Ee-3GXDK15KjkGZeOTbaiiDKxhcUj2OR22taGV7g"; // Replace with your Supabase Anon Key
// const supabase = createClient(supabaseUrl, supabaseAnonKey);

const Upload = () => {
  const [uploadFile, setUploadFile] = useState(null);
  const [category, setCategory] = useState("");
  const [fileName, setFileName] = useState("");

  const submithandler = async (e) => {
    e.preventDefault();

    if (!uploadFile || !fileName || !category) {
      toast.error("Please fill in all fields!");
      return;
    }
 try{
    const formData = new FormData();
      formData.append("file", uploadFile);
      formData.append("filename", fileName);
      formData.append("category", category);

      const response = await axios.post("http://localhost:3000/files/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("✅ Backend response:", response.data);
      toast.success("File uploaded successfully!");

      // Reset fields
      setUploadFile(null);
      setFileName("");
      setCategory("");
    } catch (err) {
      console.error("❌ Upload error:", err);
      toast.error("Upload failed!");
    }
  };


  return (
    <div className="flex flex-col justify-center items-center h-200 lg:h-160 bg-gray-50">
      <h1 className="text-3xl font-bold text-center -mt-40 lg:-mt-20">Upload Files</h1>
      <div className="flex flex-col justify-center items-center mt-10 lg:mt-10 space-y-4">
        <form onSubmit={submithandler} className="flex flex-col space-y-4">
          <input
            type="text"
            placeholder="File Name"
            className="border border-gray-300 p-4 rounded-lg w-80 lg:w-130"
            value={fileName}
            onChange={(e) => setFileName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Category (e.g. photo, video)"
            className="border border-gray-300 p-4 rounded-lg w-80 lg:w-130"
            value={category}
            onChange={(e) => setCategory(e.target.value.toLowerCase())}
          />
          <input
            type="file"
            className="cursor-pointer border border-gray-300 p-3 w-80 lg:w-130 rounded-lg file:mr-60 file:py-2 file:px-4 file:border-0 file:bg-blue-500 file:text-white"
            onChange={(e) => {
              const file = e.target.files[0];
              setUploadFile(file);
              if (file) setFileName(file.name);
            }}
          />
          <button
            type="submit"
            className="ml-8 lg:ml-30 cursor-pointer bg-blue-500 text-white p-2 rounded-lg w-64 hover:bg-blue-600 transition duration-200 mt-2"
          >
            Upload
          </button>
        </form>
      </div>
    </div>
  );
};

export default Upload;
