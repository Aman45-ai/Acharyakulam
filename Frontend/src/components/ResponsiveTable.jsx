
const ResponsiveTable = ({
  columns = [],
  rows = [],
  emptyMessage = "No records available.",
}) => {
  const getValue = (row, column, index) => {
    const key = typeof column === "string" ? column : column.key;

    return Array.isArray(row) ? row[index] : row[key];
  };

  const getLabel = (column) =>
    typeof column === "string" ? column : column.label;

  if (rows.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-[#DCCBB5] bg-[#FFFCF7] px-5 py-10 text-center">
        <p className="text-sm text-[#806D5B]">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">

      <div className="hidden overflow-x-auto rounded-2xl border border-[#E9DFD1] md:block">
        <table className="w-full border-collapse text-left">
          <thead className="bg-[#F8EFE1]">
            <tr>
              {columns.map((column) => (
                <th
                  key={typeof column === "string" ? column : column.key}
                  scope="col"
                  className="px-5 py-4 text-sm font-semibold text-[#493729]"
                >
                  {getLabel(column)}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#F0E8DC]">
            {rows.map((row, rowIndex) => (
              <tr
                key={row.id || rowIndex}
                className="bg-white transition-colors hover:bg-[#FFFCF7]"
              >
                {columns.map((column, columnIndex) => (
                  <td
                    key={typeof column === "string" ? column : column.key}
                    className="px-5 py-4 text-sm leading-6 text-[#746354]"
                  >
                    {getValue(row, column, columnIndex) ?? "—"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>


      <div className="space-y-3 md:hidden">
        {rows.map((row, rowIndex) => (
          <article
            key={row.id || rowIndex}
            className="rounded-xl border border-[#E9DFD1] bg-white p-4"
          >
            <dl className="space-y-3">
              {columns.map((column, columnIndex) => (
                <div
                  key={typeof column === "string" ? column : column.key}
                  className="flex flex-col gap-1"
                >
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#A96D32]">
                    {getLabel(column)}
                  </dt>

                  <dd className="text-sm text-[#493729]">
                    {getValue(row, column, columnIndex) ?? "—"}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
};

export default ResponsiveTable;
