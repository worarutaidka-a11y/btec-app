import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.pageShell}>
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>บริการรับซ่อมอุปกรณ์ไอทีออนไลน์</span>
          <h1>ส่งซ่อมง่าย ติดตามสถานะได้ทุกที่</h1>
          <p>
            บริการรับซ่อมคอมพิวเตอร์ โน๊ตบุ๊ก แท็บเล็ต และมือถือ พร้อมประเมินราคา
            ฟรี บริการรวดเร็ว การันตีงานซ่อม และแจ้งเตือนสถานะแบบเรียลไทม์
          </p>
          <div className={styles.heroActions}>
            <a className={`${styles.button} ${styles.buttonPrimary}`} href="#request">
              ส่งคำขอซ่อม
            </a>
            <a className={`${styles.button} ${styles.buttonSecondary}`} href="#process">
              ดูขั้นตอนการใช้งาน
            </a>
          </div>
        </div>
      </section>

      <section className={styles.featureSection}>
        <div className={styles.featureCard}>
          <h2>ส่งซ่อมง่าย</h2>
          <p>กรอกข้อมูลผ่านมือถือแล้วรอเจ้าหน้าที่ติดต่อกลับทันที</p>
        </div>
        <div className={styles.featureCard}>
          <h2>ตรวจสอบสถานะ</h2>
          <p>ติดตามสถานะการซ่อมและรับแจ้งเตือนเมื่ออุปกรณ์เสร็จเรียบร้อย</p>
        </div>
        <div className={styles.featureCard}>
          <h2>บริการครบวงจร</h2>
          <p>รับซ่อมทั้งฮาร์ดแวร์และซอฟต์แวร์ พร้อมบริการหลังการขาย</p>
        </div>
      </section>

      <section className={styles.processSection} id="process">
        <div className={styles.sectionHeading}>
          <p className={styles.sectionLabel}>ขั้นตอนการใช้งาน</p>
          <h2>4 ขั้นตอนง่าย ๆ สำหรับการส่งซ่อม</h2>
        </div>
        <div className={styles.processGrid}>
          <article className={styles.processStep}>
            <span className={styles.stepNumber}>1</span>
            <h3>ส่งคำขอ</h3>
            <p>เลือกอุปกรณ์และอธิบายปัญหาที่พบพร้อมข้อมูลติดต่อ</p>
          </article>
          <article className={styles.processStep}>
            <span className={styles.stepNumber}>2</span>
            <h3>ประเมินราคา</h3>
            <p>เจ้าหน้าที่แจ้งราคาและระยะเวลาซ่อมก่อนเริ่มงาน</p>
          </article>
          <article className={styles.processStep}>
            <span className={styles.stepNumber}>3</span>
            <h3>ซ่อมและตรวจสอบ</h3>
            <p>ช่างผู้เชี่ยวชาญดำเนินการซ่อมและตรวจเช็คระบบให้เรียบร้อย</p>
          </article>
          <article className={styles.processStep}>
            <span className={styles.stepNumber}>4</span>
            <h3>ส่งคืนพร้อมรับประกัน</h3>
            <p>รับอุปกรณ์คืนพร้อมใบรับประกันหลังการซ่อม</p>
          </article>
        </div>
      </section>

      <section className="contact-section" id="request">
        <div className="contact-card">
          <h2>พร้อมรับคำขอซ่อมแล้วหรือยัง?</h2>
          <p>
            คลิกเพื่อเริ่มต้นส่งคำขอซ่อม และให้ทีมงานติดต่อกลับภายในไม่กี่ชั่วโมง
          </p>
          <a className="button button-primary" href="#">
            ส่งคำขอซ่อมทันที
          </a>
        </div>
      </section>
    </main>
  );
}