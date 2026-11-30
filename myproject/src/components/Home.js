import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className="home">
            <div className="hero">
                <h1>חנות הספרים</h1>
                <p>הספרים שאתם אוהבים, במקום אחד</p>
                <Link to="/books" className="hero-button">לכל הספרים</Link>
            </div>

            <div className="features">
                <div className="feature">
                    <h3>מבחר גדול</h3>
                    <p>ספרים מכל הקטגוריות, עם כל הפרטים במקום אחד</p>
                </div>
                <div className="feature">
                    <h3>מחירים משתלמים</h3>
                    <p>הנחות על ספרים נבחרים, והמחיר החדש מוצג מיד</p>
                </div>
                <div className="feature">
                    <h3>ניהול קל</h3>
                    <p>אפשר להוסיף ספרים חדשים ולעדכן מלאי בלחיצה</p>
                </div>
            </div>
        </div>
    )
}
export default Home;