// src/components/FestivalCard.tsx

interface FestivalCardProps {
    id: number;
    name: string;
    city: string;
    startDate: string;
    endDate: string;
    genre: string;
    dateDisplay: string;
    dateRangeDisplay: string;
    priceRange: string;
    editUrl: string;
}



export const FestivalCard = ({
                                 name,
                                 city,
                                 startDate,
                                 endDate,
                                 genre,
                                 dateDisplay,
                                 dateRangeDisplay,
                                 priceRange,
                                 editUrl,
                                 // id se desestructura aquí, ya que está en FestivalCardProps
                                 id
                             }: FestivalCardProps) => {

    return (
        <article
            // Puedes usar el ID si lo necesitas aquí, aunque no es estrictamente necesario
            // data-id={id}
            data-festival
            data-name={name}
            data-city={city}
            data-start={startDate}
            data-end={endDate}
            className="rounded-xl border p-4 hover:shadow-sm transition shadow-[0_0_0_1px_rgba(0,0,0,0.02)]"
        >
            <div className="flex items-start justify-between gap-3">
                <header>
                    <h3 className="text-lg font-semibold">{name}</h3>
                    <p className="mt-1 text-sm text-neutral-600">{genre}</p>
                </header>
                <span
                    className="inline-flex items-center justify-center text-xs font-semibold px-2 py-1 rounded-full bg-neutral-100 border">
                    {dateDisplay}
                </span>
            </div>

            <dl className="mt-4 space-y-2 text-sm">
                <div className="flex items-center gap-2">
                    <dt className="text-neutral-500">🗓️</dt>
                    <dd>{dateRangeDisplay}</dd>
                </div>
                <div className="flex items-center gap-2">
                    <dt className="text-neutral-500">📍</dt>
                    <dd>{city}</dd>
                </div>
                <div className="flex items-center gap-2">
                    <dt className="text-neutral-500">💶</dt>
                    <dd>{priceRange}</dd>
                </div>
            </dl>

            <div className="mt-4 flex items-center justify-end gap-2">
                <a href={editUrl} className="px-2 py-1 rounded border">Editar</a>
                <button className="px-2 py-1 rounded border text-red-700">Eliminar</button>
            </div>
        </article>
    );
};