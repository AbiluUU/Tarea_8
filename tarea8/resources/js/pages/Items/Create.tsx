import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Items', href: '/items' },
    { title: 'Crear', href: '/items/create' },
];

interface Props {
    categories: string[];
}

export default function ItemsCreate({ categories }: Props) {
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState(categories[0] ?? '');
    const [description, setDescription] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setErrors({});

        router.post('/items', { title, category, description }, {
            onError: (err) => {
                const map: Record<string, string> = {};
                Object.entries(err as Record<string, string[]>).forEach(([k, v]) => {
                    if (Array.isArray(v) && v.length > 0) map[k] = v[0];
                });
                setErrors(map);
            },
            onFinish: () => setSubmitting(false),
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Crear Ítem" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Crear Nuevo Ítem</h1>
                    <Button variant="outline" onClick={() => router.visit('/items')}>Volver al Listado</Button>
                </div>

                <Card className="p-4">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium" htmlFor="title">Nombre</label>
                            <input
                                id="title"
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full rounded-none border-2 bg-background p-2 shadow-[3px_3px_0_hsl(var(--border))]"
                                placeholder="Ingresa el nombre"
                            />
                            {errors.title && <p className="text-xs text-destructive">{errors.title}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium" htmlFor="category">Categoría</label>
                            <select
                                id="category"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="w-full rounded-none border-2 bg-background p-2 shadow-[3px_3px_0_hsl(var(--border))]"
                            >
                                {categories.map((cat) => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                            {errors.category && <p className="text-xs text-destructive">{errors.category}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium" htmlFor="description">Descripción</label>
                            <textarea
                                id="description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="w-full min-h-24 rounded-none border-2 bg-background p-2 shadow-[3px_3px_0_hsl(var(--border))]"
                                placeholder="Breve descripción (opcional)"
                            />
                            {errors.description && <p className="text-xs text-destructive">{errors.description}</p>}
                        </div>

                        <div className="flex gap-2">
                            <Button type="submit" disabled={submitting}>
                                {submitting ? 'Guardando...' : 'Guardar Ítem'}
                            </Button>
                            <Button type="button" variant="outline" onClick={() => router.visit('/items')}>Cancelar</Button>
                        </div>
                    </form>
                </Card>
            </div>
        </AppLayout>
    );
}