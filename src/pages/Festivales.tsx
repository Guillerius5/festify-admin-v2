import Header from "@/components/Header.tsx";
import {useEffect, useState} from "react";
import { FestivalCard } from "@/components/FestivalCard.tsx";

interface FestivalData {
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

const API_URL = 'http://localhost:8080/festivals';

export  default function Festivales(){
    const [festivals, setFestivals] = useState<FestivalData[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchFestivals = async () => {
            try {

                const response = await fetch(API_URL);

                if (!response.ok) {
                    throw new Error(`Error ${response.status}: No se pudo obtener la lista.`);
                }

                // Asume que la API devuelve un array de FestivalData
                const data: FestivalData[] = await response.json();
                setFestivals(data);
            } catch (err) {
                console.error("Fallo al obtener festivales:", err);
                // Si el error persiste (404/CORS), esta línea se mostrará.
                setError("No se pudieron cargar los festivales.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchFestivals();
    }, []);

    if (isLoading) {
        return (
            <main className="max-w-7xl mx-auto px-4 py-8 text-center">
                <Header/>
                <p className="text-lg font-medium mt-10">Cargando festivales...</p>
            </main>
        );
    }

    // Manejo de errores
    if (error) {
        return (
            <main className="max-w-7xl mx-auto px-4 py-8 text-center">
                <Header/>
                <p className="text-red-600 font-bold mt-10">Error: {error}</p>
            </main>
        );
    }


    return (
        <>
            <Header/>
            <section id="grid" className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {festivals.map((festival) => (
                    // Asegúrate de pasar todas las props requeridas por FestivalCardProps
                    <FestivalCard
                        key={festival.id}
                        id={festival.id}
                        name={festival.name}
                        city={festival.city}
                        startDate={festival.startDate}
                        endDate={festival.endDate}
                        genre={festival.genre}
                        dateDisplay={festival.dateDisplay}
                        dateRangeDisplay={festival.dateRangeDisplay}
                        priceRange={festival.priceRange}
                        editUrl={festival.editUrl}
                    />
                ))}
            </section>
            <footer/>
        </>
    );
}