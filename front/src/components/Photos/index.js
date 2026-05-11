"use client";

import styles from "./styles.module.css";
import { useEffect, useState } from "react";
import { useFieldArray, Controller } from "react-hook-form";
import FormHelperText from "@mui/material/FormHelperText";
import Button from "@mui/material/Button";
import CloudUpload from "@mui/icons-material/CloudUpload";
import Delete from "@mui/icons-material/Delete";
import Image from "next/image";

const photoFormats = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/svg+xml",
  "image/webp",
  "image/ico",
  "image/tiff",
  "image/eps",
];

const Photos = ({ control, trigger, error, oldPhotos }) => {
  const [previews, setPreviews] = useState([]);
  const [loadError, setLoadError] = useState(false);

  const { fields, append, remove } = useFieldArray({
    control,
    name: "photos",
  });

  useEffect(() => {
    console.log(oldPhotos);
    if (oldPhotos) {
      (async () => {
        try {
          const downloadedPhotos = [];

          for (const src of oldPhotos) {
            const res = await fetch(src);
            const blob = await res.blob();

            const fileName = src.split("/").pop();
            const file = new File([blob], fileName, { type: blob.type });
            const photo = URL.createObjectURL(file);

            downloadedPhotos.push(photo);
            append(file);
          }

          setPreviews(downloadedPhotos);
        } catch (err) {
          console.error("Ошибка при загрузке изображения:", error);
        }
      })();
    }
  }, [oldPhotos]);

  // useEffect(() => {
  //   console.log(fields);
  // }, [fields]);

  const handleUploadedPhoto = (e) => {
    const addedPhotos = [];

    Array.from(e.target.files).forEach((file) => {
      if (!loadError && !photoFormats.includes(file.type)) {
        setLoadError(true);
        setTimeout(() => setLoadError(false), 3000);
        return;
      }

      const photo = URL.createObjectURL(file);

      addedPhotos.push(photo);
      append(file);
    });

    setPreviews((previews) => [...previews, ...addedPhotos]);
    trigger("photos");
    e.target.value = "";
  };

  const removePhoto = (i) => {
    setPreviews((previews) => previews.filter((_, index) => index !== i));
    remove(i);
  };

  return (
    <div className={styles.photosWrapper}>
      <h3>Фотографии</h3>
      <div className={styles.photoGrid}>
        {fields.map(({ id }, i) => (
          <Controller
            key={id}
            control={control}
            name={`photos.${i}`}
            render={() => previews[i] ? (
              <div className={styles.photoItem}>
                <Image
                  src={previews[i]}
                  alt={i + 1}
                  width={200}
                  height={200}
                  className={styles.image}
                />
                <button onClick={() => removePhoto(i)}>
                  <Delete/>
                </button>
              </div>
            ) : null}
          />
        ))}
      </div>
      <div className={styles.btnWrapper}>
        <Button
          component="label"
          variant="contained"
          startIcon={<CloudUpload />}
        >
          Загрузить фотографии
          <input
            accept="image/*"
            style={{ display: "none" }}
            type="file"
            multiple
            onChange={handleUploadedPhoto}
          />
        </Button>
        {error && (
          <FormHelperText error sx={{ fontSize: '1rem' }}>
            {error.message || error.root.message}
          </FormHelperText>
        )}
        {loadError && (
          <FormHelperText error sx={{ fontSize: '1rem' }}>
            Сюда можно загружать только фотографии
          </FormHelperText>
        )}
      </div>
    </div>
  );
};

export default Photos;
