# การ์ดเชิญงานแต่งงาน Pim & Mork

เว็บไซต์การ์ดเชิญแบบหน้าเดียวด้วย Vue 3 และ Vite ธีมสวนโทนครีม–น้ำเงิน เมื่อเข้าเว็บ ฉากหลังจะค่อย ๆ มืดลงขณะการ์ดเด้งออกจากซอง ฉากเปิดใช้เวลาประมาณ 4 วินาทีและกดข้ามได้ เมื่อเลื่อนหน้าจะเห็นภาพและดอกไม้เคลื่อนแบบ Parallax และหัวข้อทยอยเผยทีละบรรทัด เอฟเฟกต์ปรับตามการตั้งค่าลดการเคลื่อนไหวของอุปกรณ์

## เปิดโปรเจกต์

ใช้ Node.js 22.12 ขึ้นไป จากโฟลเดอร์นี้รันคำสั่งต่อไปนี้

```sh
npm ci
npm run dev
```

เปิด URL ที่ Vite แสดงในเทอร์มินัล หากต้องการสร้างไฟล์สำหรับโฮสต์แบบสแตติก ให้รัน `npm run build` และใช้ไฟล์ใน `dist/` ตรวจไฟล์ที่สร้างแล้วในเครื่องได้ด้วย `npm run preview`

## เปลี่ยนข้อมูลให้เป็นงานของคุณ

แก้ชื่อคู่บ่าวสาว เรื่องราว วันเวลา สถานที่ กำหนดการ และโทนสีชุดได้ใน [src/wedding.js](src/wedding.js) ใส่วันที่และเวลาแบบ ISO 8601 พร้อมออฟเซต เช่น `2027-12-26T15:30:00+07:00` ตัวนับถอยหลังและไฟล์ปฏิทินจะใช้วันเวลาเริ่มงานจากไฟล์นี้ เปลี่ยนรูปคู่ได้โดยเพิ่มไฟล์ใน `src/assets/` แล้วแก้เส้นทางของ `coverPhoto` กับ `storyPhoto`

### การตอบกลับคำเชิญ

ค่าเริ่มต้นเป็นแบบฟอร์มตัวอย่างที่บันทึกคำตอบไว้ในเบราว์เซอร์ของผู้กรอก หากต้องการรับคำตอบจริง ให้กำหนด URL ของบริการใน `rsvpEndpoint` บริการจะได้รับคำขอ `POST` พร้อม JSON ซึ่งประกอบด้วย `name`, `attending` (`yes` หรือ `no`), `guests` และ `note` บริการควรตรวจข้อมูลและส่งสถานะ 2xx เมื่อบันทึกสำเร็จ หากบริการอยู่ต่างโดเมน ให้รองรับ CORS สำหรับโดเมนของการ์ด

## ภาพประกอบ

ภาพตัวอย่างสร้างด้วย ImageGen แบบ built-in แล้วบันทึกเป็น WebP ในโปรเจกต์

- [garden-wedding.webp](src/assets/garden-wedding.webp)  
  Use case: photorealistic-natural. Asset type: main photo for a luxury Thai garden wedding invitation. Portrait 4:5 composition, warm analog editorial wedding photography, a young adult Thai bride with long dark hair in a simple off-shoulder ivory wedding gown and loose veil and a young adult Thai groom in a classic black tuxedo. They stand intimately with their foreheads touching on a garden path, candid side profiles, bride holding a loose petite white bouquet, almost full body and framed medium wide. Couple fills the central 55 percent of image width, their heads around 41 percent down the image, leaving lush negative space at top and edges for an arched crop. Behind them a beautiful old-world ivy-covered garden estate, pale stone steps and stone balustrade, towering cypress and abundant green foliage, quiet golden late-afternoon sidelight. Beautiful realistic skin, muted olive tones, aged ivory, mild film grain, understated high-end wedding magazine photography. Single photo edge to edge. No letters, border, collage, graphic design or watermark.
- [blue-botanicals.webp](src/assets/blue-botanicals.webp)  
  Use case: illustration-story. Asset type: isolated botanical corner artwork for a premium letterpress wedding invitation. A single asymmetrical botanical posy of delicate periwinkle blue hydrangeas, a few large blue anemones, white blue-edged blossoms and thin olive-gray stems with leaves, in the illustration style of an 18th-century cyan-blue copperplate botanical engraving lightly tinted with powder-blue gouache. Compose in a relaxed curved L-shaped spray from the lower left and across to the upper right, with airy pulled-apart delicate stems, approximately 7 open blossoms, plenty of fine texture, no bouquet ribbon, no vase, no scene. Tonal range navy indigo outlines to muted dusty blue petals. Entire botanical edges visible with a small margin. Genuine transparent background, no white mat or paper, isolated. Landscape 4:3 canvas, no text, no logo, no frame, no shadow.
- [garden-portrait.webp](src/assets/garden-portrait.webp)  
  Use case: photorealistic-natural. Asset type: secondary wedding invitation photo. Create one NEW portrait 4:5 editorial shot from the same Thai garden wedding, using the reference photo solely as wedding styling, palette and subjects continuity. The Thai groom in tuxedo and bride in ivory off-shoulder gown sit close together on the low stone balustrade at the garden estate, viewed from the side, laughing at one another, with a bouquet of white flowers and greenery resting on the bride's lap. Medium cropped from mid thighs, dark ivy behind them, dappled filtered light, candid genuine expressions, more flowers in the foreground. Same gently warm quiet analog film colors and elegant realism as the reference, completely new crop and pose. No text, no montage, no border or graphic design.
# Marry-Card-Test
