'use client';

import { useState, useEffect } from 'react';

export default function Tasques() {

    const [tasques, setTasques] = useState([]);
    const [titol, setTitol] = useState('');
    const [assignatura, setAssignatura] = useState('');
    const [data, setData] = useState('');
    const [filtre, setFiltre] = useState('totes');
    const [carregat, setCarregat] = useState(false);

    // Obtenir les tasques del servidor
    async function obtenirTasques() {
        const resposta = await fetch('/api/tasks');

        if (resposta.ok) {
            const dades = await resposta.json();
            setTasques(dades);
            setCarregat(true);
        } else {
            alert('No s’han pogut carregar les tasques.');
        }
    }

    // Carregar les tasques quan s'obre la pàgina
    useEffect(() => {
        obtenirTasques();
    }, []);

    // Guardar les tasques al servidor
    async function guardarTasques(novesTasques) {
        const resposta = await fetch('/api/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(novesTasques)
        });

        if (resposta.ok) {
            setTasques(novesTasques);
            return true;
        } else {
            alert('No s’han pogut guardar les tasques.');
            return false;
        }
    }

    // Afegir una nova tasca
    async function afegirTasca(event) {
        event.preventDefault();

        const novaTasca = {
            id: Date.now(),
            titol: titol,
            assignatura: assignatura,
            data: data,
            completada: false
        };

        const novesTasques = [...tasques, novaTasca];

        if (await guardarTasques(novesTasques)) {
            setTitol('');
            setAssignatura('');
            setData('');
        }
    }

    // Canviar l'estat d'una tasca
    function completarTasca(id) {
        const novesTasques = tasques.map(tasca => {
            if (tasca.id === id) {
                return {
                    ...tasca,
                    completada: !tasca.completada
                };
            }

            return tasca;
        });

        guardarTasques(novesTasques);
    }

    // Eliminar una tasca
    function eliminarTasca(id) {
        const novesTasques = tasques.filter(tasca => tasca.id !== id);

        guardarTasques(novesTasques);
    }

    // Comptar les tasques
    const pendents = tasques.filter(tasca => !tasca.completada).length;
    const completades = tasques.filter(tasca => tasca.completada).length;

    // Filtrar les tasques
    let tasquesFiltrades = tasques;

    if (filtre === 'pendents') {
        tasquesFiltrades = tasques.filter(tasca => !tasca.completada);
    }

    if (filtre === 'completades') {
        tasquesFiltrades = tasques.filter(tasca => tasca.completada);
    }

    return (
        <div>
            <h2>Afegir una tasca</h2>

            <form onSubmit={afegirTasca}>

                <input
                    type="text"
                    placeholder="Nom de la tasca"
                    value={titol}
                    onChange={event => setTitol(event.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Assignatura"
                    value={assignatura}
                    onChange={event => setAssignatura(event.target.value)}
                    required
                />

                <input
                    type="date"
                    value={data}
                    onChange={event => setData(event.target.value)}
                    required
                />

                <button type="submit" disabled={!carregat}>
                    Afegir tasca
                </button>

            </form>

            <h2>Resum de les tasques</h2>

            <div className="resum">
                <p>Total: {tasques.length}</p>
                <p>Pendents: {pendents}</p>
                <p>Completades: {completades}</p>
            </div>

            <h2>Les meves tasques</h2>

            <div className="filtres">

                <button
                    className={filtre === 'totes' ? 'actiu' : ''}
                    onClick={() => setFiltre('totes')}
                >
                    Totes
                </button>

                <button
                    className={filtre === 'pendents' ? 'actiu' : ''}
                    onClick={() => setFiltre('pendents')}
                >
                    Pendents
                </button>

                <button
                    className={filtre === 'completades' ? 'actiu' : ''}
                    onClick={() => setFiltre('completades')}
                >
                    Completades
                </button>

            </div>

            {!carregat && (
                <p>Carregant les tasques...</p>
            )}

            {carregat && tasquesFiltrades.length === 0 && (
                <p>No hi ha tasques per mostrar.</p>
            )}

            {tasquesFiltrades.map(tasca => (
                <div
                    className={tasca.completada ? 'tasca completada' : 'tasca'}
                    key={tasca.id}
                >
                    <h3>{tasca.titol}</h3>
                    <p>Assignatura: {tasca.assignatura}</p>
                    <p>Data límit: {tasca.data}</p>
                    <p>Estat: {tasca.completada ? 'Completada' : 'Pendent'}</p>

                    <button onClick={() => completarTasca(tasca.id)}>
                        {tasca.completada ? 'Marcar com a pendent' : 'Completar'}
                    </button>

                    <button
                        className="eliminar"
                        onClick={() => eliminarTasca(tasca.id)}
                    >
                        Eliminar
                    </button>
                </div>
            ))}
        </div>
    );
}