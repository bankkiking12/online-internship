function Card({
  title,
  children,
  footer,
  className = "",
  hover = true,
}) {
  return (
    <div
      className={`
        bg-white rounded-2xl shadow-md p-6 transition duration-300
        ${hover ? "hover:shadow-xl hover:-translate-y-1" : ""}
        ${className}
      `}
    >
      {title && (
        <h3 className="text-lg font-semibold text-gray-700 mb-4">
          {title}
        </h3>
      )}

      <div className="text-gray-600">
        {children}
      </div>

      {footer && (
        <div className="mt-6 pt-4 border-t text-sm text-gray-500">
          {footer}
        </div>
      )}
    </div>
  );
}

export default Card;