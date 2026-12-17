interface CatalogHeaderProps {
  resultCount: number;
}

const CatalogHeader = ({ resultCount }: CatalogHeaderProps) => {
  return (
    <div className="flex items-center justify-between px-4 pb-2 pt-4">
      <h1 className="text-xl font-bold text-gray-900">Catálogo</h1>
      <span className="text-sm text-gray-500">
        {resultCount} {resultCount === 1 ? "resultado" : "resultados"}
      </span>
    </div>
  );
};

export default CatalogHeader;
