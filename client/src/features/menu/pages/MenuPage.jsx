import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Modal from "../../../components/ui/Modal";
import MenuHeader from "../components/MenuHeader";
import MenuList from "../components/MenuList";
import QrCodeView from "../components/QrCodeView";
import useMenu from "../hooks/useMenu";

const MenuPage = () => {
  const navigate = useNavigate();
  const {
    items,
    qrCode,
    menuUrl,
    isLoading,
    error,
    fetchMenuItems,
    removeMenuItem,
    fetchQrCode,
  } = useMenu();

  const [isQrOpen, setIsQrOpen] = useState(false);

  useEffect(() => {
    fetchMenuItems().catch(() => {});
  }, [fetchMenuItems]);

  const handleShowQr = () => {
    setIsQrOpen(true);
    if (!qrCode) fetchQrCode().catch(() => {});
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${item.name}"?`)) return;
    await removeMenuItem(item._id).catch(() => {});
  };

  return (
    <div className="flex flex-col gap-8">
      <MenuHeader onAdd={() => navigate("/dashboard/menu/create")} />

      {error && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-600">
          {error}
        </p>
      )}

      <MenuList
        items={items}
        isLoading={isLoading}
        onShowQr={handleShowQr}
        onDelete={handleDelete}
      />

      <Modal isOpen={isQrOpen} onClose={() => setIsQrOpen(false)} title="Menu QR code">
        <QrCodeView qrCode={qrCode} menuUrl={menuUrl} isLoading={isLoading} />
      </Modal>
    </div>
  );
};

export default MenuPage;
