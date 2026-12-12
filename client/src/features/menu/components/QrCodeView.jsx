const QrCodeView = ({ qrCode, menuUrl, isLoading }) => {
  if (isLoading && !qrCode) {
    return <div className="mx-auto h-56 w-56 animate-pulse rounded-xl bg-slate-100" />;
  }

  if (!qrCode) {
    return (
      <p className="text-center text-sm text-gray-500">
        QR code isn't available yet.
      </p>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <img
        src={qrCode}
        alt="Menu QR code"
        className="h-56 w-56 rounded-xl border border-gray-200 p-2"
      />
      {menuUrl && (
        <a
          href={menuUrl}
          target="_blank"
          rel="noreferrer"
          className="break-all text-center text-sm text-sky-800 hover:underline"
        >
          {menuUrl}
        </a>
      )}
      <a
        href={qrCode}
        download="menu-qr.png"
        target="_blank"
        rel="noreferrer"
        className="text-sm font-semibold text-primary hover:text-primary-hover"
      >
        Download QR
      </a>
    </div>
  );
};

export default QrCodeView;
