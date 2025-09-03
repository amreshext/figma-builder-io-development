export default function Card({ title, action, children }) {
  return (
    <section className="rounded-md border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-gray-200 px-4 py-2">
        <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
        {action ? <div className="text-xs text-gray-600">{action}</div> : null}
      </div>
      <div className="p-4">{children}</div>
    </section>
  );
}
