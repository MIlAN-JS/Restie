import QRCode from "qrcode";
import env from "../config/env.config.js";
import imagekit from "../config/imagekit.config.js";

const QR_FOLDER = "/restro/menu-qr";

export interface UploadedQrCode {
  url: string;
  fileId: string;
}

export const getPublicMenuUrl = (ownerId: string): string =>
  `${env.CLIENT_URL}/menu/${ownerId}`;

export const generateMenuQrCode = async (ownerId: string): Promise<UploadedQrCode> => {
  const buffer = await QRCode.toBuffer(getPublicMenuUrl(ownerId), {
    type: "png",
    errorCorrectionLevel: "M",
    margin: 2,
    width: 512,
  });

  const { url, fileId } = await imagekit.upload({
    file: buffer,
    fileName: `menu-${ownerId}.png`,
    folder: QR_FOLDER,
    useUniqueFileName: false,
  });

  return { url, fileId };
};
