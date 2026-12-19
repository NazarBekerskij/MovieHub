function Header ({onAddClick}) {
    return (
        <header>
            <input type="text" placeholder="Пошук фільмів" />
            <button onClick={onAddClick}>+ Додати фільм</button>
        </header>
    )
}

export default Header