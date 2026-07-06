import styles from './styles/home.module.css'
import logo from './assets/Logojmt.png'

import profileimg from './assets/portfolio profile.png'

function Home(){



    return(
        <div>
        <section className={styles.header}>

        <div className={styles.headerLogo}>
            <img src={logo} alt="Logo website" />
        </div>

        <div className={styles.headerMenu}>
            <li>Home</li>
            <li>About</li>
            <li>Projects</li>
            <li>Skills</li>
            <li>Contact</li>
        </div>  

        <div className={styles.contactButton}>
            <button>Calls now</button>
        </div>

    </section>

        {/* Hero section */}
    <div className={styles.heroSection}>

        <div className={styles.rightCon}>
            <h1>Hello I'm <span className={styles.JoemarColor}>Joemar Tolero</span></h1>
            <p>I recently graduated with a Bachelor of Science in Information Technology. I enjoy building responsive web applications, solving technical problems, and continuously learning new technologies. I'm currently seeking opportunities where I can contribute, grow, and make an impact.</p>
            
        <button className={styles.callNow}>Call Now</button>
        <button className={styles.viewProj}>View Projects</button>

        </div>

        
        <div className={styles.leftCon}>
            <img src={profileimg} alt="" />
        </div>
    </div>

    </div>
    )
}

export default Home