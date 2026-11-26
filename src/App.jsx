import React, { useState } from "react";
import "./App.css";

function App() {

    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    const skills = [
        "COMMUNICATION SKILLS",
        "MS OFFICE",
        "HTML",
        "CSS"
    ];

    return (
        <>
            <div className="container">

            
                <header className="header">

                    <div className="logo">
                        <img src="/harshini-pic.png" alt="Harshini" />
                        <span>HARSHINI</span>
                    </div>

                    <div
                        className="menu-icon"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <i className="fa-solid fa-bars"></i>
                    </div>

                    <nav className={`navbar ${menuOpen ? "active" : ""}`}>

                        <a href="#Home" onClick={closeMenu}>HOME</a>
                        <a href="#about" onClick={closeMenu}>ABOUT</a>
                        <a href="#skills" onClick={closeMenu}>SKILLS</a>
                        <a href="#education" onClick={closeMenu}>EDUCATION</a>
                        <a href="#CONTACT" onClick={closeMenu}>CONTACT</a>

                    </nav>

                </header>



                <section className="home" id="Home">

                    <div className="home-detail">

                        <h1>I AM HARSHINI</h1>

                        <h2>I am Website Developer</h2>

                        <div className="download">

                            <a
                                href="/image/Harshini-CV.pdf"
                                className="button"
                                download
                            >
                                DOWNLOAD CV
                            </a>

                            <div className="icons">

                                <a href="#" aria-label="Github">
                                    <i className="fa-brands fa-github"></i>
                                </a>

                                <a href="#" aria-label="LinkedIn">
                                    <i className="fa-brands fa-linkedin"></i>
                                </a>

                                <a href="#" aria-label="Twitter">
                                    <i className="fa-brands fa-square-twitter"></i>
                                </a>

                                <a href="#" aria-label="YouTube">
                                    <i className="fa-brands fa-square-youtube"></i>
                                </a>

                            </div>

                        </div>

                    </div>

                    <div className="home-img">

                        <div className="img-box">

                            <img src="/Ini.jpeg" alt="Harshini" />

                        </div>

                    </div>

                </section>

                <section id="about" className="ABOUT">

                    <h2>ABOUT ME</h2>

                    <p>
                        I am Harshini, a website developer from Madurai.
                        I love creating beautiful websites.
                    </p>

                    <div className="about-details">

                        <p>
                            <strong>DOB :</strong> 03-04-2005
                        </p>

                        <p>
                            <strong>Gender :</strong> Female
                        </p>

                        <p>
                            <strong>Location :</strong> Y.Kodikulam
                        </p>

                    </div>

                </section>



                <section id="skills" className="SKILLS">

                    <div className="skills">

                        <h2>SKILLS</h2>

                        <div className="skills-details">

                            {skills.map((skill, index) => (
                                <p key={index}>{skill}</p>
                            ))}

                        </div>

                    </div>

                </section>

                <section id="education" className="education">

                    <h2>EDUCATION</h2>

                    <div className="education-details">

                        <p>Bachelor of Arts (B.A. ECONOMICS)</p>

                        <p>LADY DOAK COLLEGE</p>

                        <p>PASSING YEAR: 2025</p>

                    </div>

                </section>

    <section id="CONTACT" className="contact">

    <div className="contact-top">

        <h1>CONTACT US</h1>

        <div className="box">

            <h4>LOCATION</h4>

            <p>Y.KODIKULAM, MADURAI-625104</p>

        </div>

        <div className="box">

            <h4>PHONE NUMBER</h4>

            <p>9345337206</p>

        </div>

        <div className="box">

            <h4>EMAIL</h4>

            <p>harshiniduraipandi03@gmail.com</p>

        </div>

    </div>

</section>

            </div>

            <section className="thank-you">

                <img src="/Thank.png" alt="Thank You" />

            </section>

        </>
    );
}

export default App;