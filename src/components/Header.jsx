function Header() {
    const hour = new Date().getHours();

    let greeting = "Good evening";
    let accentColor = "royalblue";

    if (hour < 12) {
        greeting = "Good morning";
        accentColor = "tomato";
    } else if (hour < 18) {
        greeting = "Good afternoon";
        accentColor = "seagreen";
    }

    return (
        <header>
            <h1 className="title" style={{ color: accentColor }}>
                {greeting}, Aqua!
            </h1>
            <p>Current hour: {hour}:00</p>
        </header>
    );
}

export default Header;