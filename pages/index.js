import styles from '../styles/home.module.css'
import Image from 'next/image'

function Home() {
  return (
    <main className={styles.main}>
      <table border="0">
        <tr>
	        <td valign="top">
  	        <Image src="/images/patrick_kling.jpg" alt="a picture of Patrick Kling" width="500" height="750" border="0"/>
	        </td>
	        <td>
	          &nbsp;&nbsp;&nbsp;
	        </td>
	        <td>
  	        <h1>Patrick Kling</h1>
	          <p><a href="mailto:patrick.kling@gmail.com">patrick.kling@gmail.com</a></p>
	          <p></p>
	          <p>
	            I am a software engineering director at <a href="http://www.google.com/">Google</a>, where I lead the <a href="https://cloud.google.com/health/">Cloud Healthcare &amp; Life Sciences</a> engineering team (part of <a href="https://cloud.google.com">Google Cloud</a>).
	          </p>
	          <p>
	            Previously, I was a PhD student in the Database Research Group at the <a href="http://www.uwaterloo.ca/">University of Waterloo</a> under the supervision of <a href="http://www.cs.uwaterloo.ca/~tozsu/">M. Tamer &Ouml;zsu</a>.
	          </p>
	          <p></p>
	          <p><a href="http://ca.linkedin.com/in/pkling">My profile on LinkedIn</a></p>
	       </td>
         </tr>
     </table>
    </main>
  )
}

export default Home
