// Stands in for Wavelength's inline image upload: returns a data URL instead of an S3 URL.
export const fileToDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => (typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("read failed")))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
