import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Items', href: '/items' },
    { title: 'Estadísticas', href: '/items/stats' },
];

interface StatRow {
    category: string;
    count: number;
}

interface Props {
    stats: StatRow[];
}

export default function ItemsStats({ stats }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Estadísticas por Categoría" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Estadísticas por Categoría</h1>
                        <p className="text-sm text-muted-foreground">Conteo de ítems agrupado por categoría</p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={() => router.visit('/items')}>Volver al Listado</Button>
                        <Button variant="secondary" onClick={() => router.visit('/items/create')}>Crear Ítem</Button>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {stats.map((row) => (
                        <Card key={row.category} className="p-4">
                            <div className="flex items-center justify-between">
                                <div className="space-y-1">
                                    <h3 className="text-lg font-semibold">{row.category}</h3>
                                    <p className="text-sm text-muted-foreground">Ítems en esta categoría</p>
                                </div>
                                <span className="flex h-10 w-10 items-center justify-center rounded-none border-2 bg-secondary text-base font-bold text-secondary-foreground shadow-[3px_3px_0_hsl(var(--border))]">
                                    {row.count}
                                </span>
                            </div>
                        </Card>
                    ))}
                </div>

                {stats.length === 0 && (
                    <div className="flex items-center justify-center py-12">
                        <p className="text-muted-foreground">No hay estadísticas disponibles</p>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}