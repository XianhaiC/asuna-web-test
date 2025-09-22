"use client";

import { useRef } from "react";

import { AsunaButton, AsunaIcon } from "@/components/asuna";

export default function AsunaFileUpload({ onFileAccept = () => {} }) {
  const inputRef = useRef();

  return (
    <>
      <input
        type="file"
        ref={inputRef}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            onFileAccept(file);

            if (inputRef.current) {
              inputRef.current.value = "";
            }
          }
        }}
        style={{ display: "none" }}
        accept="image/png, image/jpeg, image/webp"
      />
      <AsunaButton
        size="sm"
        variant="solid"
        text="Upload file"
        icon={<AsunaIcon.FileUpload />}
        onClick={() => inputRef.current?.click()}
      />
    </>
  );
}
