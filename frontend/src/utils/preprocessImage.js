export const preprocessFirstName = (file) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = URL.createObjectURL(file);

    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      const width = img.width;
      const height = img.height;

      // 🟢 السطر الأول (prenom)
      const cropX = width * 0.35;   // ⬅️ رجعنا لليسار
const cropY = height * 0.26;
const cropWidth = width * 0.42;  // ⬅️ وسعنا
const cropHeight = height * 0.07;

      canvas.width = cropWidth;
      canvas.height = cropHeight;

      ctx.drawImage(img, cropX, cropY, cropWidth, cropHeight, 0, 0, cropWidth, cropHeight);

      canvas.toBlob((blob) => resolve(blob), "image/png");
    };
  });
};

export const preprocessLastName = (file) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = URL.createObjectURL(file);

    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      const width = img.width;
      const height = img.height;

      // 🔵 السطر الثاني (nom)
      const cropX = width * 0.35;
const cropY = height * 0.33;
const cropWidth = width * 0.42;
const cropHeight = height * 0.07;

      canvas.width = cropWidth;
      canvas.height = cropHeight;

      ctx.drawImage(img, cropX, cropY, cropWidth, cropHeight, 0, 0, cropWidth, cropHeight);

      canvas.toBlob((blob) => resolve(blob), "image/png");
    };
  });
};


export const preprocessCIN = (file) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = URL.createObjectURL(file);

    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      const width = img.width;
      const height = img.height;

      // 🎯 zone CIN (لتحت)
      const cropX = width * 0.05;
      const cropY = height * 0.75;
      const cropWidth = width * 0.4;
      const cropHeight = height * 0.2;

      canvas.width = cropWidth;
      canvas.height = cropHeight;

      ctx.drawImage(
        img,
        cropX,
        cropY,
        cropWidth,
        cropHeight,
        0,
        0,
        cropWidth,
        cropHeight
      );

      canvas.toBlob((blob) => resolve(blob), "image/png");
    };
  });
};