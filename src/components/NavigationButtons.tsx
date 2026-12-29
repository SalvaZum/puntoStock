export function NavigationButtons({ isFirst, isLast, currentPage, setCurrentPage }: { isFirst: boolean; isLast: boolean; currentPage: number; setCurrentPage: (page: number) => void }) {
    return (
        <div className="flex items-center gap-2">
            <button
                className={`${isFirst ? "opacity-50 cursor-not-allowed" : "hover:bg-slate-400"} bg-slate-300 rounded-2xl text-slate-600 px-3 py-1.5`}
                disabled={isFirst}
                type="button"
                onClick={() => setCurrentPage(currentPage - 1)}
            >
                Atrás
            </button>
            <button
                className={`${isLast ? "opacity-50 cursor-not-allowed" : "hover:bg-slate-400"} bg-slate-300 rounded-2xl text-slate-600 px-3 py-1.5`}
                disabled={isLast}
                type="button"
                onClick={() => setCurrentPage(currentPage + 1)}
            >
                Adelante
            </button>
        </div>
    )
}
