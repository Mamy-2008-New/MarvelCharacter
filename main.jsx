import React, { useState, useEffect } from 'react';

const initialCharacters = {
"characters": [
    {
    "id": 1,
    "name": "Spider-Man",
    "realName": "Peter Parker",
    "universe": "Earth-616"
    },
    {
    "id": 2,
    "name": "Iron Man",
    "realName": "Tony Stark",
    "universe": "Earth-616"
    },
    {
    "id": 3,
    "name": "Captain America",
    "realName": "Steve Rogers",
    "universe": "Earth-616"
    },
    {
    "id": 4,
    "name": "Black Widow",
    "realName": "Natasha Romanoff",
    "universe": "Earth-616"
    },
    {
    "id": 5,
    "name": "Black Panther",
    "realName": "T'Challa",
    "universe": "Earth-616"
    },
    {
    "id": 6,
    "name": "Doctor Strange",
    "realName": "Stephen Strange",
    "universe": "Earth-616"
    },
    {
    "id": 7,
    "name": "Scarlet Witch",
    "realName": "Wanda Maximoff",
    "universe": "Earth-616"
    },
    {
    "id": 8,
    "name": "Hulk",
    "realName": "Bruce Banner",
    "universe": "Earth-616"
    }
]
};

const App = () => {
const [characters, setCharacters] = useState([]);
const [newCharacter, setNewCharacter] = useState({ name: '', realName: '', universe: '' });
const [editingCharacter, setEditingCharacter] = useState(null);


useEffect(() => {
    const fetchCharacters = () => {
    setCharacters(initialCharacters.characters);
    };
    fetchCharacters();
}, []);


const createCharacter = (character) => {
    const newCharWithId = {
    ...character,
    id: characters.length > 0 ? Math.max(...characters.map(c => c.id)) + 1 : 1,
    };
    setCharacters([...characters, newCharWithId]);
};


const updateCharacter = (id, updatedCharacter) => {
    setCharacters(
    characters.map((char) => (char.id === id ? { ...updatedCharacter, id } : char))
    );
    setEditingCharacter(null); 
};


const deleteCharacter = (id) => {
    setCharacters(characters.filter((char) => char.id !== id));
};


const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (newCharacter.name && newCharacter.realName && newCharacter.universe) {
    createCharacter(newCharacter);
    setNewCharacter({ name: '', realName: '', universe: '' }); 
    }
};


const handleUpdateSubmit = (e) => {
    e.preventDefault();
    if (editingCharacter && editingCharacter.name && editingCharacter.realName && editingCharacter.universe) {
    updateCharacter(editingCharacter.id, editingCharacter);
    }
};

return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-8 font-sans transition-colors duration-300">
    <div className="container mx-auto p-6 bg-white dark:bg-gray-800 rounded-xl shadow-2xl">
        <h1 className="text-4xl font-extrabold text-center text-indigo-600 dark:text-indigo-400 mb-8">Gestion des Personnages</h1>
        {}
        <div className="mb-10">
        <h2 className="text-2xl font-bold mb-4 text-center">Créer un nouveau personnage</h2>
        <form onSubmit={handleCreateSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 p-6 bg-indigo-50 dark:bg-indigo-950 rounded-xl shadow-inner">
            <input
            type="text"
            placeholder="Nom"
            value={newCharacter.name}
            onChange={(e) => setNewCharacter({ ...newCharacter, name: e.target.value })}
            className="col-span-1 p-3 border border-indigo-300 dark:border-indigo-700 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            />
            <input
            type="text"
            placeholder="Vrai Nom"
            value={newCharacter.realName}
            onChange={(e) => setNewCharacter({ ...newCharacter, realName: e.target.value })}
            className="col-span-1 p-3 border border-indigo-300 dark:border-indigo-700 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            />
            <input
            type="text"
            placeholder="Univers"
            value={newCharacter.universe}
            onChange={(e) => setNewCharacter({ ...newCharacter, universe: e.target.value })}
            className="col-span-1 p-3 border border-indigo-300 dark:border-indigo-700 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            />
            <button
            type="submit"
            className="col-span-1 p-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition-transform transform hover:scale-105 shadow-md"
            >
            Ajouter
            </button>
        </form>
        </div>
        {}
        <div>
        <h2 className="text-2xl font-bold mb-4 text-center">Liste des personnages</h2>
        <div className="space-y-6">
            {characters.length > 0 ? (
            characters.map((char) => (
                <div
                key={char.id}
                className="flex flex-col md:flex-row items-center justify-between p-6 bg-gray-50 dark:bg-gray-700 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                <div className="flex-grow mb-4 md:mb-0">
                    <p className="text-lg font-semibold text-indigo-600 dark:text-indigo-400">{char.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Vrai Nom: {char.realName}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Univers: {char.universe}</p>
                </div>
                <div className="flex space-x-2">
                    <button
                    onClick={() => setEditingCharacter(char)}
                    className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white font-bold rounded-lg transition-transform transform hover:scale-105 shadow-md"
                    >
                    Modifier
                    </button>
                    <button
                    onClick={() => deleteCharacter(char.id)}
                    className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-bold rounded-lg transition-transform transform hover:scale-105 shadow-md"
                    >
                    Supprimer
                    </button>
                </div>
                </div>
            ))
            ) : (
            <p className="text-center text-gray-500 dark:text-gray-400">Aucun personnage trouvé. Créez-en un !</p>
            )}
        </div>
        </div>
        {}
        {editingCharacter && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-2xl w-full max-w-md">
            <h2 className="text-2xl font-bold text-center mb-6">Modifier le personnage</h2>
            <form onSubmit={handleUpdateSubmit} className="space-y-4">
                <input
                type="text"
                placeholder="Nom"
                value={editingCharacter.name}
                onChange={(e) => setEditingCharacter({ ...editingCharacter, name: e.target.value })}
                className="w-full p-3 border border-indigo-300 dark:border-indigo-700 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
                <input
                type="text"
                placeholder="Vrai Nom"
                value={editingCharacter.realName}
                onChange={(e) => setEditingCharacter({ ...editingCharacter, realName: e.target.value })}
                className="w-full p-3 border border-indigo-300 dark:border-indigo-700 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
                <input
                type="text"
                placeholder="Univers"
                value={editingCharacter.universe}
                onChange={(e) => setEditingCharacter({ ...editingCharacter, universe: e.target.value })}
                className="w-full p-3 border border-indigo-300 dark:border-indigo-700 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
                <div className="flex justify-end space-x-4 mt-6">
                <button
                    type="button"
                    onClick={() => setEditingCharacter(null)}
                    className="px-6 py-3 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold rounded-lg transition-colors shadow-md"
                >
                    Annuler
                </button>
                <button
                    type="submit"
                    className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition-colors shadow-md"
                >
                    Mettre à jour
                </button>
                </div>
            </form>
            </div>
        </div>
        )}
    </div>
    </div>
);
};

export default App;