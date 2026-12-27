function Example() {
  return (
    <div className="grid w-full max-w-lg grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {["One", "Two", "Three"].map((label) => (
        <div
          key={label}
          className="rounded-lg border border-kova-line bg-kova-elevated px-4 py-6 text-center text-sm"
        >
          {label}
        </div>
      ))}
    </div>
  )
}

export { Example }
