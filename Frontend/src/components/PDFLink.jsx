
import { FileDown, FileText } from "lucide-react";

const PDFLink = ({
  title,
  file,
  available = false,
  download = false,
}) => {
  if (!available || !file) {
    return null;
  }

  return (
    <a
      href={file}
      target="_blank"
      rel="noopener noreferrer"
      download={download ? true : undefined}
      className="group flex items-center gap-4 rounded-xl border border-[#E9DFD1] bg-white p-4 transition-all duration-300 hover:border-[#D5B58D] hover:bg-[#FFFCF7] hover:shadow-sm"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F8EFE1] text-[#A96D32]">
        <FileText size={21} />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold text-[#38271D] transition-colors group-hover:text-[#A96D32]">
          {title}
        </h3>

        <p className="mt-1 text-xs text-[#8B7967]">
          PDF Document
        </p>
      </div>

      <FileDown
        size={19}
        className="shrink-0 text-[#A96D32]"
      />
    </a>
  );
};

export default PDFLink;
