
import { FileText } from "lucide-react";
import PDFLink from "./PDFLink";

const CircularList = ({
  categories = [],
  emptyMessage = "No documents are currently available.",
}) => {
  const availableDocuments = categories.flatMap((category) =>
    (category.documents || [])
      .filter((document) => document.available && document.file)
      .map((document) => ({
        ...document,
        categoryTitle: category.title,
      }))
  );

  if (availableDocuments.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#DCCBB5] bg-[#FFFCF7] px-5 py-10 text-center">
        <FileText
          size={32}
          className="mx-auto mb-3 text-[#B99A76]"
        />

        <p className="text-sm text-[#806D5B]">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {categories.map((category) => {
        const documents = (category.documents || []).filter(
          (document) => document.available && document.file
        );

        if (documents.length === 0) {
          return null;
        }

        return (
          <section key={category.title}>
            <h2 className="mb-4 font-serif text-2xl font-semibold text-[#38271D]">
              {category.title}
            </h2>

            <div className="grid gap-3 md:grid-cols-2">
              {documents.map((document) => (
                <PDFLink
                  key={document.file}
                  title={document.title}
                  file={document.file}
                  available={document.available}
                />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default CircularList;
