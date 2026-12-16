import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";


//Contextul ne permite sa folosim lista de favorite in mai multe componente, fara sa trimitem props peste tot.
const FavoritesContext = createContext(null);


//Privider-ul ofera datele si functiile tuturor componentelor
export function FavoritesProvider({ children }) {
//State-ul care pastreaza evenimentele favorite, la prima incarcare , verificam daca exista favorite la localStorage.
const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem("eventify-favorites");
    return savedFavorites ? JSON.parse(savedFavorites) : [];
});

//Salvam lista in localStorage, de fiecare data cand se modifica favoritele
useEffect(() => {
    localStorage.setItem("eventify-favorites", JSON.stringify(favorites));
}, [favorites]);

//Adaugam un eveniment la favorite.
const addFavorite = (event) => {
    setFavorites((prev) => {
        //Verificam daca evenimentul exista deja , nu permite duplicari
        if (prev.some((item) => item.id === event.id)) {
            return prev;
        }
        //Daca nu exista il adauga in lista
     return [...prev, event];   
    });
};

//Eliminam un eveniment din favorite folosind ID-ul.
const removeFavorite = (eventId) => {
    setFavorites((prev) => prev.filter((event) => event.id !== eventId));
};

//Verificam daca un eveniment este deja favorit.
const isFavorite = (eventId) => {
    return favorites.some((event) => event.id === eventId);
};

//Punem datele si functiile la dispozitia componentelor.
return (
    <FavoritesContext.Provider value = {{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite
    }}
    >
    {children}
    </FavoritesContext.Provider>
);

}
//Hook personalizat pentru accesarea contextului.
export function useFavorites() {
    return useContext(FavoritesContext);
}

