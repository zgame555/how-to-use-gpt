# เลือกและใช้ GPT ให้เต็มประสิทธิภาพ

> **หลักเดียวที่ต้องจำ:** เลือกด้วยความเสี่ยงและหลักฐาน ไม่ใช่ชื่อรุ่น
>
> **งานโต้ตอบ:** เริ่ม Terra เมื่องานทั่วไปและขอบเขตชัด, ขึ้น Sol เมื่อกำกวมหรือเสียหายสูง, ทดลอง Luna เมื่องานซ้ำและตรวจอัตโนมัติได้
>
> **ระบบ production:** ใช้ Sol สร้าง quality baseline → วัดด้วยงานจริง → ลดรุ่นหรือ effort เมื่อผลยังผ่านเกณฑ์

คู่มือนี้อธิบายการเลือก **GPT-5.6 Sol / Terra / Luna** สำหรับ ChatGPT, Codex และ OpenAI API โดยเน้นงานพัฒนา software และงานวิชาชีพที่ต้องแลกกันระหว่างคุณภาพ ความเร็ว และต้นทุน

ได้แรงบันดาลใจด้านโครงเรื่องจาก [zgame555/how-to-use-claude](https://github.com/zgame555/how-to-use-claude) แต่เขียนเนื้อหา ตัวอย่าง และข้อแนะนำใหม่สำหรับระบบของ OpenAI โดยอ้างอิงเอกสารทางการ ไม่ได้สมมติว่าโมเดลหรือฟีเจอร์ของสองค่ายเทียบกันแบบหนึ่งต่อหนึ่ง

ข้อมูลรุ่นและราคาอัปเดตล่าสุด: **2 สิงหาคม 2026** — ชื่อรุ่น ราคา availability และ UI เปลี่ยนได้เสมอ โปรดตรวจ [Model catalog](https://developers.openai.com/api/docs/models), [Model guidance](https://developers.openai.com/api/docs/guides/model-guidance?model=gpt-5.6) และ [Pricing](https://developers.openai.com/api/docs/pricing) ก่อนนำตัวเลขไปใช้ตัดสินใจทางธุรกิจ

## เปิดใช้งาน Field Guide แบบ interactive

ถ้าต้องการเห็นภาพรวมก่อนอ่านรายละเอียด ให้เปิด [GPT Field Guide](./index.html) ซึ่งเป็นหน้าเว็บ static ที่ออกแบบเป็นแผนที่การตัดสินใจในสไตล์ ChatGPT workspace: canvas สีเรียบ, sidebar แบบ conversation history, green action accent, model picker, reading progress, สารบัญที่ติดตามตำแหน่ง, ปุ่มคัดลอกตัวอย่าง และโหมดกลางคืน

```bash
python3 -m http.server 8000
# แล้วเปิด http://127.0.0.1:8000/
```

หน้าเว็บเหมาะสำหรับการไล่ flow ตั้งแต่ `risk → model → evidence → approval`; README ฉบับนี้เป็นแหล่งรายละเอียดสำหรับ API, eval, cost, safety และตัวอย่างที่นำไปใช้ต่อได้

### ทางลัดสำหรับผู้อ่าน

| ถ้าต้องการ | เริ่มอ่านที่ |
|---|---|
| เลือกโมเดลให้จบเร็ว | [เลือกโมเดลภายใน 30 วินาที](#3-เลือกโมเดลภายใน-30-วินาที) |
| ตั้งค่า ChatGPT/Codex/API | [สลับโมเดลและ reasoning](#4-สลับโมเดลและ-reasoning-อย่างไร) |
| ออกแบบระบบ API ที่ route หลายรุ่น | [Production routing](#9-ออกแบบระบบ-routing-สำหรับ-api) และ [evals](#10-วัดคุณภาพด้วย-evals) |
| ประเมินและลดค่าใช้จ่าย | [คำนวณและลดต้นทุน](#11-คำนวณและลดต้นทุน) |
| วาง guardrail สำหรับงานสำคัญ | [กฎสำหรับงานเสี่ยงสูง](#14-กฎสำหรับงานเสี่ยงสูง) |

---

## สารบัญ

1. [แยก ChatGPT, Codex และ API ให้ออกก่อน](#1-แยก-chatgpt-codex-และ-api-ให้ออกก่อน)
2. [รู้จัก GPT-5.6 ทั้งสามรุ่น](#2-รู้จัก-gpt-56-ทั้งสามรุ่น)
3. [เลือกโมเดลภายใน 30 วินาที](#3-เลือกโมเดลภายใน-30-วินาที)
4. [สลับโมเดลและ reasoning อย่างไร](#4-สลับโมเดลและ-reasoning-อย่างไร)
5. [คันโยกที่สำคัญกว่าการเปลี่ยนโมเดล](#5-คันโยกที่สำคัญกว่าการเปลี่ยนโมเดล)
6. [สูตรทำงานที่ใช้ได้กับทุกโปรเจกต์](#6-สูตรทำงานที่ใช้ได้กับทุกโปรเจกต์)
7. [เลือกตามสายงาน](#7-เลือกตามสายงาน)
8. [เคสจริง](#8-เคสจริง)
9. [ออกแบบระบบ routing สำหรับ API](#9-ออกแบบระบบ-routing-สำหรับ-api)
10. [วัดคุณภาพด้วย evals](#10-วัดคุณภาพด้วย-evals)
11. [คำนวณและลดต้นทุน](#11-คำนวณและลดต้นทุน)
12. [สัญญาณว่าเลือกโมเดลหรือวิธีทำงานผิด](#12-สัญญาณว่าเลือกโมเดลหรือวิธีทำงานผิด)
13. [เรื่องที่เข้าใจผิดบ่อย](#13-เรื่องที่เข้าใจผิดบ่อย)
14. [กฎสำหรับงานเสี่ยงสูง](#14-กฎสำหรับงานเสี่ยงสูง)
15. [มุมมองแบบ senior](#15-มุมมองแบบ-senior)
16. [Cheat sheet](#16-cheat-sheet)
17. [แหล่งอ้างอิงทางการ](#17-แหล่งอ้างอิงทางการ)

---

## 1. แยก ChatGPT, Codex และ API ให้ออกก่อน

คำว่า “ใช้ GPT” อาจหมายถึงผลิตภัณฑ์คนละแบบ ซึ่งมีวิธีเลือกโมเดล การคิดค่าใช้จ่าย และขอบเขตควบคุมต่างกัน

| พื้นผิว | เหมาะกับ | เลือกโมเดลอย่างไร | ค่าใช้จ่ายหลัก |
|---|---|---|---|
| **ChatGPT** | สนทนา วิเคราะห์ เขียน ค้นคว้า ทำงานกับไฟล์ | ตัวเลือกใต้ช่องพิมพ์ตาม plan/workspace | subscription และ usage limit |
| **Codex app / CLI / IDE** | อ่าน แก้ ทดสอบ และ review code ใน repo | model picker, `/model`, `--model`, `config.toml` | plan/credits หรือ API ตามวิธี login |
| **OpenAI API** | ฝังโมเดลใน product, backend, agent และ automation | ระบุ `model` และพารามิเตอร์ใน request | tokens, tools และ service tier |

สิ่งสำคัญ:

- การมี ChatGPT subscription **ไม่ได้แปลว่า** มี API credit และ API key ไม่ได้ให้สิทธิ์ plan ของ ChatGPT
- ชื่อที่เห็นใน UI อาจเป็น preset เช่น Power, Smarter, Faster, Max หรือ Ultra ไม่จำเป็นต้องตรงกับ model ID ใน API แบบหนึ่งต่อหนึ่ง
- availability ขึ้นกับ plan, workspace policy, region, client version และวิธี authentication
- เปรียบเทียบราคา API กับโควตา ChatGPT ตรง ๆ ไม่ได้ แต่ตรรกะเรื่องคุณภาพ/ความเร็ว/ต้นทุนยังใช้ร่วมกันได้

---

## 2. รู้จัก GPT-5.6 ทั้งสามรุ่น

GPT-5.6 ใช้ชื่อ **Sol / Terra / Luna** แทนแนวคิดรุ่นหลัก / mini / nano ของตระกูลก่อนหน้า

| โมเดล | Model ID | บทบาท | เลือกเมื่อ |
|---|---|---|---|
| **GPT-5.6 Sol** | `gpt-5.6-sol` หรือ alias `gpt-5.6` | ความสามารถสูงสุด | งานกำกวม ซับซ้อน มูลค่าสูง ต้องตัดสินใจหรือเกลาผลงานมาก |
| **GPT-5.6 Terra** | `gpt-5.6-terra` | ตัวทำงานประจำวัน | ต้องการ reasoning และ tool use ที่ดี แต่ไม่ต้องใช้ความลึกสูงสุดของ Sol |
| **GPT-5.6 Luna** | `gpt-5.6-luna` | งานชัดเจน ปริมาณมาก | extraction, classification, transformation และ structured summary ที่นิยามคำตอบดีไว้แล้ว |

`gpt-5.6` เป็น alias ที่ route ไป **GPT-5.6 Sol** ไม่ใช่ตัวกลางของตระกูล

### ความสามารถและขนาดบริบท

| โมเดล | Context window | Max input | Max output | Text | Image input | Reasoning | Function calling / Structured outputs |
|---|---:|---:|---:|---|---|---|---|
| GPT-5.6 Sol | 1,050,000 | 922,000 | 128,000 | เข้า/ออก | รองรับ | รองรับ | รองรับ |
| GPT-5.6 Terra | 1,050,000 | 922,000 | 128,000 | เข้า/ออก | รองรับ | รองรับ | รองรับ |
| GPT-5.6 Luna | 1,050,000 | 922,000 | 128,000 | เข้า/ออก | รองรับ | รองรับ | รองรับ |

`Context window` คือเพดานรวมของ input และ output ไม่ใช่โควตา input 1,050,000 tokens บวก output อีก 128,000 tokens ดังนั้น request หนึ่งรับ input ได้สูงสุด 922,000 tokens เมื่อกันพื้นที่ output เต็มเพดาน

ทั้งสามรุ่นรองรับ tools หลักผ่าน Responses API เช่น web search, file search, code interpreter, hosted shell, apply patch, computer use และ MCP ตาม model catalog ปัจจุบัน แต่ **การรองรับเครื่องมือไม่ได้แปลว่าคุณภาพเท่ากัน** งาน agentic ที่ต้องวางแผนและฟื้นตัวจากความผิดพลาดยังได้ประโยชน์จาก Sol/Terra มากกว่า

### ราคา API แบบ Standard — short context

ราคาต่อ 1 ล้าน tokens (USD):

| โมเดล | Input | Cached input | Cache write | Output |
|---|---:|---:|---:|---:|
| GPT-5.6 Sol | $5.00 | $0.50 | $6.25 | $30.00 |
| GPT-5.6 Terra | $2.00 | $0.20 | $2.50 | $12.00 |
| GPT-5.6 Luna | $0.20 | $0.02 | $0.25 | $1.20 |

ข้อสังเกต:

- Terra ถูกกว่า Sol 2.5 เท่าทั้ง input และ output
- Luna ถูกกว่า Terra 10 เท่า จึงมีผลมากกับงานปริมาณสูง
- output แพงกว่า input 6 เท่าในตระกูลนี้ การบังคับให้ตอบยาวโดยไม่จำเป็นจึงเพิ่มต้นทุนเร็ว
- request ที่มี input เกิน 272K tokens ใช้อัตรา long-context: input 2 เท่าและ output 1.5 เท่าสำหรับ request ทั้งก้อน
- cache write คิด 1.25 เท่าของ uncached input ส่วน cache read ถูกกว่า input ปกติมาก
- tools บางชนิดคิดค่าบริการเพิ่มต่อ call; ตารางข้างบนไม่รวม tool fees

### จำง่ายแบบไม่ทำให้เข้าใจผิด

```text
Sol    = คิดลึก ตัดสินใจ จัดการความกำกวม เกลางานสำคัญ
Terra  = ทำงานทั่วไปที่ยังต้อง reasoning และใช้เครื่องมือ
Luna   = ทำตามโจทย์ที่ชัด ซ้ำได้ วัดคำตอบได้ และมีปริมาณมาก
```

นี่ไม่ใช่ pipeline บังคับว่า “Sol ต้องคิด → Terra ต้องเขียน → Luna ต้องเก็บงาน” ทุกครั้ง งานเดียวอาจใช้ Terra จบได้ หรือใช้ Sol ทั้งหมดเมื่อความเสี่ยงสูง การแบ่งรุ่นคุ้มก็ต่อเมื่อค่าประสานงานต่ำกว่าประโยชน์ที่ได้

---

## 3. เลือกโมเดลภายใน 30 วินาที

ถาม 5 ข้อนี้ตามลำดับ:

1. **พลาดแล้วเสียหายมากไหม?** เงิน สิทธิ์ ข้อมูล การตัดสินใจที่ย้อนยาก หรือ production incident → เริ่ม Sol
2. **โจทย์กำกวมและต้องตัดสินใจหลายชั้นไหม?** → Sol
3. **เป็นงานทั่วไปที่ต้องอ่านบริบท ใช้ tools และตรวจผลไหม?** → Terra
4. **คำตอบที่ดีนิยามได้ชัดและงานทำซ้ำจำนวนมากไหม?** → ทดลอง Luna
5. **มี eval ยืนยันว่ารุ่นเล็กผ่านเกณฑ์หรือยัง?** ถ้ายัง → อย่าลดรุ่นเพราะความรู้สึก

### Flow เลือกโมเดล

```mermaid
flowchart TD
    A["เริ่มจากงานจริง"] --> B{"พลาดแล้วเสียหายสูงไหม?"}
    B -- "ใช่" --> S["GPT-5.6 Sol<br/>เริ่ม medium หรือ high"]
    B -- "ไม่ใช่" --> C{"โจทย์กำกวม<br/>หรือต้องตัดสินใจหลายชั้นไหม?"}
    C -- "ใช่" --> S
    C -- "ไม่ใช่" --> D{"ต้อง reasoning<br/>อ่านบริบท หรือใช้ tools ไหม?"}
    D -- "ใช่" --> T["GPT-5.6 Terra<br/>เริ่ม medium"]
    D -- "ไม่ใช่" --> E{"งานชัด ซ้ำ<br/>และตรวจอัตโนมัติได้ไหม?"}
    E -- "ใช่" --> L["GPT-5.6 Luna<br/>เริ่ม low หรือ medium"]
    E -- "ไม่แน่ใจ" --> T

    S --> V["รัน eval และ validation"]
    T --> V
    L --> V
    V --> P{"ผ่าน accuracy target ไหม?"}
    P -- "ผ่าน" --> X["ใช้งานและ monitor"]
    P -- "ไม่ผ่าน" --> U["ปรับ prompt/context/tools<br/>เพิ่ม effort หรือขึ้นรุ่น"]
    U --> V
```

อ่านจากบนลงล่าง: **ความเสียหายและความกำกวม** เป็นตัวเลือก Sol, **งานทั่วไปที่ต้องคิดและใช้เครื่องมือ** เป็นพื้นที่ของ Terra, ส่วน Luna ต้องมีทั้งโจทย์ชัดและวิธีตรวจผล หลังเลือกแล้วทุกเส้นทางยังต้องผ่าน eval ไม่ใช่จบที่ model picker

### Decision table

| ลักษณะงาน | เริ่มที่ | Reasoning เริ่มต้น | เหตุผล |
|---|---|---|---|
| กำกวม ซับซ้อน มูลค่าสูง | Sol | medium หรือ high | ต้องใช้ judgment และวางแผน |
| งาน software ทั่วไป | Terra หรือ Sol | medium | สมดุลคุณภาพกับความเร็ว |
| extraction/classification ที่มี schema ชัด | Luna | low หรือ medium | volume สูงและตรวจผลได้ |
| debug ที่ยังไม่รู้ root cause | Sol | high/xhigh | ต้องสร้างและหักล้างสมมติฐาน |
| refactor ตาม pattern ที่พิสูจน์แล้ว | Luna/Terra | low/medium | ขอบเขตชัด แต่ยังต้องตรวจ build/test |
| architecture/security review | Sol | high/xhigh | ความผิดพลาดกระทบกว้าง |
| copy ทั่วไป | Terra | low/medium | ไม่มีโมเดล “สายคำ” แยกในตระกูลนี้ |
| copy สำคัญต่อแบรนด์หรือ conversion | Sol | medium/high | ต้องใช้ nuance และการตัดสินใจ |

### หลักจาก OpenAI ที่ใช้กับ production

1. กำหนด accuracy target ว่า “ดีพอขึ้น production” คือเท่าไร
2. เริ่มด้วยโมเดลที่เก่งที่สุดเพื่อสร้าง baseline
3. เก็บชุด eval จาก input/output จริง
4. ทดลองรุ่นที่ถูกและเร็วกว่า
5. ลดรุ่นเมื่อยังรักษา accuracy target ได้เท่านั้น

ดังนั้น “Terra เป็น default ที่คุ้ม” เป็น heuristic ที่ดีสำหรับงานโต้ตอบที่ขอบเขตชัด ถ้ายังไม่แน่ใจว่าโจทย์ซับซ้อนเพียงใดให้เริ่ม Sol ส่วนระบบ production ควรพิสูจน์ด้วย eval ไม่ใช่เลือกจากตารางเพียงอย่างเดียว

---

## 4. สลับโมเดลและ reasoning อย่างไร

### 4.1 ChatGPT และ Codex app

ใช้ model/reasoning control ใต้ช่องพิมพ์ ตัวเลือกที่พบบ่อย:

- **Power**: ค่าเริ่มต้นที่ใช้ Sol กับ reasoning ระดับกลาง
- **Smarter**: เพิ่มความลึกของ reasoning
- **Faster**: เน้นความเร็ว/ต้นทุน
- **Advanced**: เลือก Sol, Terra, Luna รุ่นเฉพาะ และ effort เอง
- **Max**: ให้โมเดลเดียวคิดกับโจทย์ยากนานขึ้น
- **Ultra**: ใช้ subagents แยกงานหลายส่วนแล้วรวมผล เหมาะกับงานที่ขนานได้จริง

ตัวเลือกจริงขึ้นกับ account และ client version ถ้าไม่เห็น Max/Ultra ให้ตรวจ Settings, workspace policy และ plan ก่อน

### 4.2 Codex CLI — ระดับ session

เปิด session ด้วยโมเดลที่ต้องการ:

```bash
codex --model gpt-5.6
codex --model gpt-5.6-terra
codex -m gpt-5.6-luna
```

ใน session แบบ interactive ใช้:

```text
/model
```

สำหรับคำสั่ง non-interactive:

```bash
codex exec -m gpt-5.6-terra "Review the current changes and report real risks"
```

### 4.3 Codex — ค่าเริ่มต้นถาวร

ChatGPT desktop app, Codex CLI และ IDE extension ใช้ `config.toml` ร่วมกัน เพิ่มค่าต่อไปนี้ใน `~/.codex/config.toml` หรือ project config ที่รองรับ:

```toml
model = "gpt-5.6-terra"
model_reasoning_effort = "medium"
model_verbosity = "medium"
```

ใช้ `--model` สำหรับ override ครั้งเดียว และใช้ `/model` เมื่อต้องการเปลี่ยนระหว่าง session ไม่ควรแก้ config ไปมาสำหรับงานชั่วคราว

> **หมายเหตุเฉพาะ Codex ณ วันที่อัปเดต:** เมื่อ login ด้วย ChatGPT, `gpt-5.4` และ `gpt-5.4-mini` มีกำหนด retire จาก Codex วันที่ 31 สิงหาคม 2026 เอกสารแนะนำให้แทนด้วย `gpt-5.6-terra` และ `gpt-5.6-luna` ตามลำดับใน saved config, custom agents และ scheduled tasks การ retire นี้ไม่กระทบ OpenAI API หรือ Codex ที่ authenticate ด้วย API key ของตนเอง

### 4.4 Codex custom agent — แยกรุ่นตามงาน

สร้างไฟล์ project-scoped ที่ `.codex/agents/test-writer.toml`:

```toml
name = "test_writer"
description = "เขียน unit tests ตาม behavior และ pattern ที่มีอยู่ โดยไม่แก้ production code"
model = "gpt-5.6-luna"
model_reasoning_effort = "medium"
sandbox_mode = "workspace-write"
developer_instructions = """
อ่าน test ที่มีอยู่ก่อนเสมอ
เขียนเฉพาะ test ตาม behavior ที่ parent agent ระบุ
ห้ามแก้ production code
รัน test ที่เกี่ยวข้องและสรุป failure โดยไม่ซ่อนผลล้มเหลว
"""
```

ตั้งจำนวน subagents ใน `.codex/config.toml` ได้:

```toml
[agents]
max_concurrent_threads_per_session = 4
default_subagent_model = "gpt-5.6-terra"
default_subagent_reasoning_effort = "medium"
```

แล้วสั่งให้ชัด:

```text
มอบหมายให้ test_writer เขียนเทสต์ของโมดูลทั้ง 4 ที่เป็นอิสระต่อกัน
ให้หนึ่ง agent รับผิดชอบหนึ่งโมดูล รอทุกตัวเสร็จ แล้วรวมผล test และไฟล์ที่แก้
```

ใช้ subagents เมื่อ:

- มีงานอิสระอย่างน้อย 2–3 workstreams
- การอ่าน/log/test แต่ละส่วนสร้าง context noise มาก
- ไฟล์ที่แก้ไม่ชนกัน หรือแต่ละ agent ทำแบบ read-only
- ผลลัพธ์ของแต่ละงานสรุปกลับมาได้ชัด

อย่าใช้เพียงเพราะ “หลาย agent น่าจะเก่งกว่า” ทุก agent ใช้ tokens และมี coordination overhead งานเขียนที่แตะไฟล์เดียวกันพร้อมกันมักช้ากว่า agent เดียว

### 4.5 OpenAI API — Responses API

Python:

```python
from openai import OpenAI

client = OpenAI()

response = client.responses.create(
    model="gpt-5.6-terra",
    reasoning={"effort": "medium"},
    text={"verbosity": "medium"},
    input="Review this API contract. Find correctness and security risks.",
)

print(response.output_text)
```

TypeScript:

```typescript
import OpenAI from "openai";

const client = new OpenAI();

const response = await client.responses.create({
  model: "gpt-5.6-terra",
  reasoning: { effort: "medium" },
  text: { verbosity: "medium" },
  input: "Review this API contract. Find correctness and security risks.",
});

console.log(response.output_text);
```

OpenAI แนะนำ Responses API สำหรับ reasoning, tool calling และ multi-turn workflows แม้ Chat Completions ยังรองรับอยู่

> **Compatibility ที่ต้องระวัง:** สำหรับ GPT-5.6 การใช้ function tools ผ่าน Chat Completions รองรับเฉพาะ effective reasoning ระดับ `none` เท่านั้น และค่า default ของ GPT-5.6 คือ `medium` หากจำเป็นต้องใช้ Chat Completions ต่อ ให้ตั้ง `reasoning_effort: "none"` อย่างชัดเจน; หากต้องการทั้ง reasoning และ tools ให้ใช้ Responses API

### 4.6 Pro mode — ไม่ใช่ model ID ใหม่

เมื่อต้องการ reliability สูงสุดกับงานยากและยอมแลก latency/tokens:

```python
response = client.responses.create(
    model="gpt-5.6-sol",
    reasoning={
        "effort": "xhigh",
        "mode": "pro",
    },
    input="Find a migration plan that preserves all financial invariants...",
)
```

GPT-5.6 Pro ใช้ `reasoning.mode: "pro"` กับโมเดลเดิม ไม่ใช่ slug แบบ `gpt-5.6-pro` ค่า default ของ effort เมื่อไม่ระบุคือ `medium` ทั้ง standard และ pro จึงควรตั้งใจเลือกเองและวัดผล

---

## 5. คันโยกที่สำคัญกว่าการเปลี่ยนโมเดล

หลายครั้งปัญหาไม่ได้มาจากรุ่น แต่เกิดจากโจทย์ บริบท เครื่องมือ หรือวิธีตรวจงาน

### 5.1 Prompt ที่ดี: บอก outcome ไม่บงการทุก token

โครง prompt ที่ใช้ได้กว้าง:

```text
เป้าหมาย:
- ผลลัพธ์สุดท้ายที่ต้องการคืออะไร

บริบท:
- ระบบ/ผู้ใช้/ข้อเท็จจริงที่จำเป็นต่อการตัดสินใจ

ข้อจำกัด:
- สิ่งที่ห้ามเปลี่ยน ขอบเขต เวลา compatibility และงบประมาณ

เกณฑ์เสร็จ:
- tests, metrics, format หรือหลักฐานอะไรที่ต้องผ่าน

ขอบเขตอำนาจ:
- ทำอะไรต่อได้เอง และการกระทำใดต้องถามก่อน
```

GPT-5.6 เข้าใจ intent ได้ดีขึ้น จึงไม่จำเป็นต้องเขียนขั้นตอนละเอียดทุกบรรทัด แต่ยังต้องบอก domain context, hard constraints, approval boundaries และ success criteria ให้ชัด

หลีกเลี่ยง:

- system prompt ยาวที่มีกฎซ้ำหรือขัดกัน
- examples จำนวนมากที่ไม่ได้สะท้อนงานจริง
- สั่ง “ละเอียดที่สุด” แต่ไม่บอกว่าส่วนใดสำคัญ
- สั่ง “ทำให้ดี” โดยไม่มีตัววัด
- สั่ง agent ให้ลงมือ แต่ไม่กำหนดการกระทำที่ต้องขออนุมัติ

คำแนะนำ GPT-5.6 เน้น prompt ที่กระชับขึ้น: ตัดคำสั่งซ้ำ ลด tool description ที่ฟุ่มเฟือย และวัดผลหลังตัดทุกครั้ง

### 5.2 Context window ใหญ่ ไม่ได้แปลว่าควรยัดทุกอย่าง

ทั้งสามรุ่นรับบริบทได้มากกว่า 1M tokens แต่บริบทที่ใหญ่เกินจำเป็นมีต้นทุน 4 แบบ:

1. จ่าย input มากขึ้น
2. latency สูงขึ้น
3. เกิน 272K แล้วเข้า long-context pricing
4. ข้อมูลสำคัญถูกฝังใน noise จนคุณภาพลดลง

แนวปฏิบัติ:

- หนึ่ง chat ต่อหนึ่ง coherent outcome
- เปลี่ยนเป้าหมายหลักให้เปิด task/chat ใหม่พร้อม handoff summary
- ใช้ file search/retrieval ดึงเฉพาะส่วนที่เกี่ยวข้อง แทนการส่ง knowledge base ทั้งหมด
- ให้ subagent อ่านพื้นที่กว้างแล้วส่งกลับเฉพาะหลักฐานและข้อสรุป
- วาง requirement และ invariant สำคัญใกล้กับคำสั่งปัจจุบัน
- API ระยะยาวให้ใช้ conversation state, `previous_response_id` และ compaction ตามเอกสาร แทนต่อ string ประวัติแบบไร้ขอบเขต

### 5.3 Reasoning effort

GPT-5.6 API รองรับ:

```text
none → low → medium → high → xhigh → max
```

| Effort | ใช้กับ |
|---|---|
| `none` | งานตรงมากและ latency สำคัญ ใช้เป็น baseline |
| `low` | classification, extraction, rewrite, transform ที่ชัด |
| `medium` | จุดเริ่มต้นสมดุลสำหรับงานทั่วไป |
| `high` | หลายขั้น มี trade-off ต้องตรวจ assumptions |
| `xhigh` | debug ยาก architecture/security/critical review |
| `max` | งานยากที่สุดที่ quality สำคัญกว่าเวลาและ usage |

กฎปฏิบัติ:

- ใช้ effort ต่ำที่สุดที่ยังผ่าน eval
- คำตอบตื้นแต่ direction ถูก → ลองเพิ่ม effort ก่อนเปลี่ยนรุ่น
- คำตอบเข้าใจโจทย์ผิดหรือ judgment ไม่พอ → เพิ่มรุ่น
- งานตรงไปตรงมาแต่ช้า → ลด effort ก่อนลดรุ่น
- migration จากรุ่นก่อน ให้เทียบ effort เดิมกับต่ำลงหนึ่งระดับ เพราะ GPT-5.6 อาจรักษาคุณภาพด้วย tokens น้อยลง

reasoning tokens ไม่ปรากฏเป็นข้อความ แต่กิน context และคิดราคาเป็น output tokens ตรวจได้ที่ `usage.output_tokens_details.reasoning_tokens` ส่วน `max_output_tokens` จำกัดผลรวมของ reasoning, ข้อความที่มองเห็น และ formatting tokens ถ้าตั้งต่ำเกินไป response อาจจบแบบ `incomplete` ก่อนมีข้อความให้ผู้ใช้เห็น

### 5.4 Verbosity ไม่ใช่ reasoning

`text.verbosity` มี `low`, `medium`, `high` และควบคุมระดับรายละเอียดของคำตอบ ไม่ใช่ความลึกในการคิด

```python
response = client.responses.create(
    model="gpt-5.6-terra",
    reasoning={"effort": "high"},
    text={"verbosity": "low"},
    input="Give the decision, evidence, material caveats, and next action.",
)
```

นี่คือการ “คิดลึกแต่ตอบสั้น” ซึ่งเหมาะกับ routing, triage และ executive output อย่าเพิ่ม verbosity เพื่อแก้ reasoning และอย่าเพิ่ม effort เพียงเพราะต้องการบทความยาว

### 5.5 เครื่องมือและหลักฐาน

โมเดลที่เก่งแต่ไม่มีข้อมูลปัจจุบันอาจแพ้รุ่นเล็กที่ได้ใช้เครื่องมือถูกตัว:

| ความต้องการ | เครื่องมือ/วิธีที่เหมาะ |
|---|---|
| ข้อมูลล่าสุด | web search พร้อม source policy |
| ข้อมูลในเอกสารจำนวนมาก | file search / retrieval |
| คำนวณหรือวิเคราะห์ข้อมูล | code interpreter |
| แก้ repo | Codex พร้อม shell, apply patch และ tests |
| เรียก business system | function calling หรือ MCP |
| output ที่ parse ได้ | Structured Outputs / JSON schema |
| UI จริง | browser/computer tool พร้อม screenshot และ validation |

หลักสำคัญ: ถ้าคำตอบตรวจจาก source, test, compiler, database constraint หรือ schema ได้ ให้ตรวจด้วยสิ่งนั้น ไม่ใช้ “โมเดลดูมั่นใจ” เป็นหลักฐาน

### 5.6 Prompt caching, Batch, Flex และ Fast mode

- **Prompt caching**: วาง prefix ที่คงที่ เช่น system instructions, tool definitions และเอกสารอ้างอิงซ้ำไว้ก่อนส่วนที่เปลี่ยน วัด cache hit/write จาก usage จริง
- **Batch**: เหมาะกับงานจำนวนมากที่ไม่ต้องตอบทันที ราคาต่างจาก Standard และมีรูปแบบการส่งงานเฉพาะ
- **Flex**: เหมาะเมื่อยอมรอและยอมรับความแปรผันของเวลาเพื่อแลกต้นทุน
- **Fast mode**: ใช้ `service_tier: "fast"` หรือชื่อเดิม `"priority"` เมื่อต้องการ latency ต่ำลงและรับราคาที่สูงขึ้นได้

อย่าเปิดทุกอย่างพร้อมกันแล้วสรุปว่าอะไรช่วย ควรเปลี่ยนทีละตัวและเทียบ accuracy, p50/p95 latency, tokens, tool calls และ cost ต่อ task ที่สำเร็จ

---

## 6. สูตรทำงานที่ใช้ได้กับทุกโปรเจกต์

### งานแบบ interactive / Codex

```mermaid
flowchart TD
    A["1. Define<br/>outcome · constraints · invariants"] --> B["2. Explore<br/>อ่านเส้นทางจริงและเก็บหลักฐาน"]
    B --> C["3. Plan<br/>เลือกแนวทางและ trade-off"]
    C --> D["4. Execute<br/>ทำ diff เล็กที่ตรวจได้"]
    D --> E["5. Verify<br/>test · lint · typecheck · build · preview"]
    E --> F{"ผ่านการตรวจไหม?"}
    F -- "ไม่ผ่าน" --> G["วินิจฉัย failure จากหลักฐาน<br/>ไม่ patch แบบเดา"]
    G --> B
    F -- "ผ่าน" --> H["6. Review<br/>ตรวจ diff รวมและความเสี่ยง"]
    H --> I{"เกณฑ์เสร็จครบไหม?"}
    I -- "ยัง" --> C
    I -- "ครบ" --> J["ส่งมอบพร้อมผลตรวจ<br/>และข้อจำกัดที่ยังเหลือ"]
```

ตำแหน่งของโมเดลใน flow นี้ไม่ตายตัว: Sol เหมาะกับ Define/Plan/critical review, Terra เหมาะกับ implementation ส่วนใหญ่ และ Terra/Luna subagents ช่วย Explore หรือทำงานซ้ำที่ขนานได้ เครื่องมืออย่าง test และ compiler เป็นผู้ตัดสินเส้น Verify

```text
1. Define    กำหนด outcome, constraints, invariants และวิธีตรวจ
2. Explore   อ่านเส้นทางจริงและหา evidence ก่อนแก้
3. Plan      เลือกแนวทางและ trade-off ที่พอดีกับขอบเขต
4. Execute   ลงมือเป็น diff เล็กที่ตรวจได้
5. Verify    test, lint, typecheck, build หรือเปิดดูของจริง
6. Review    ตรวจ diff รวม ความเสี่ยง และสิ่งที่ยังไม่ได้พิสูจน์
```

การแบ่งรุ่นที่เป็นจุดเริ่มต้น:

```text
Define/Architecture   Sol high
Implementation       Terra medium หรือ Sol สำหรับส่วน critical
Parallel exploration Terra/Luna medium แบบ read-only
Repetitive transform Luna low/medium หลังมีตัวอย่างที่ผ่านแล้ว
Final critical review Sol high/xhigh
```

ไม่จำเป็นต้องสลับทุกขั้น ถ้า Terra ถือ context ครบและทำงานผ่านเกณฑ์ การให้ Terra ทำต่อจนจบมักถูกกว่าการให้ agent ใหม่อ่านทุกอย่างใหม่

### กฎเหล็ก 5 ข้อ

1. **โมเดลไม่แทน test และ invariant** — Sol ก็เขียนบั๊กได้
2. **ความเสี่ยงสูงต้องมี human approval** — โดยเฉพาะเงิน ข้อมูล สิทธิ์ การ deploy และการสื่อสารออกนอกองค์กร
3. **รอยต่อระบบสำคัญกว่าส่วนที่อยู่เดี่ยว ๆ** — transaction, retry, timeout, event ordering และ partial failure ต้องออกแบบ
4. **เริ่มจากหลักฐาน ไม่เริ่มจาก patch** — reproduce และ trace ก่อนแก้บั๊ก
5. **เปลี่ยนรุ่นด้วย eval ไม่ใช่อารมณ์** — เก็บตัวอย่างที่พังไว้เป็น regression suite

### เมื่อไรควรขนาน

ขนานเมื่อ workstreams เป็นอิสระ เช่น:

- agent A ตรวจ security
- agent B หา test gaps
- agent C ตรวจ docs/API ที่ patch พึ่งพา
- agent D รัน browser reproduction

ไม่ควรขนานเมื่อ:

- ทุก agent ต้องแก้ไฟล์กลางเดียวกัน
- งาน B รอผลออกแบบจากงาน A
- requirement ยังไม่นิ่ง
- ผลงานไม่มีเกณฑ์รวมที่ชัด

---

## 7. เลือกตามสายงาน

### Frontend

| งาน | รุ่นเริ่มต้น | Effort |
|---|---|---|
| วาง information architecture, design system, complex UX | Sol | high |
| สร้างหน้า/component ตาม design ที่ชัด | Terra | medium |
| responsive, rename props, repetitive styling | Luna/Terra | low/medium |
| debug state/render/hydration ที่เกิดข้าม layer | Sol | high/xhigh |
| accessibility audit | Terra/Sol | high |
| copy ใน UI | Terra | medium |

ความสวยไม่ได้มาจาก model choice อย่างเดียว ต้องมีวงจร:

```text
สร้าง → render → เปิดดูหลาย viewport → เทียบ reference → แก้ → ตรวจ accessibility
```

รุ่นกลางที่เห็น preview และแก้ 3 รอบมักดีกว่ารุ่นใหญ่ที่เขียนครั้งเดียวโดยไม่เห็นผลจริง

### Backend

| งาน | รุ่นเริ่มต้น | Effort |
|---|---|---|
| API/domain/data architecture | Sol | high |
| endpoint และ business logic ทั่วไป | Terra | medium |
| auth, permission, tenancy boundary | Sol | high/xhigh |
| validation ที่กระทบสิทธิ์/เงิน/ข้อมูล | Terra/Sol | high |
| DTO, schema mapping, fixture | Luna | low/medium |
| race, deadlock, consistency, N+1 | Sol | high/xhigh |

### Data / Analytics / AI feature

| งาน | รุ่นเริ่มต้น | Effort |
|---|---|---|
| นิยาม metric และ causal assumptions | Sol | high |
| SQL/analysis ทั่วไปพร้อม schema | Terra | medium |
| classify/extract เป็น schema จำนวนมาก | Luna | low/medium |
| RAG answer synthesis พร้อม citations | Terra/Sol | medium/high |
| ออกแบบ eval dataset และ failure taxonomy | Sol | high |
| embeddings/moderation/image/audio | ใช้ specialized model | ตาม model นั้น |

อย่าใช้ GPT text model ทำทุก modality เพียงเพราะเรียก API เดียวกัน OpenAI มีโมเดลเฉพาะสำหรับ embeddings, moderation, image, video, speech, transcription และ realtime

### Mobile

| งาน | รุ่นเริ่มต้น | Effort |
|---|---|---|
| navigation/state/offline architecture | Sol | high |
| screen, view model, API integration | Terra | medium |
| strings/assets/layout แบบซ้ำ | Luna | low |
| lifecycle, signing, permission, device-specific crash | Sol | high/xhigh |

มือถือเพิ่มความเสี่ยงจาก lifecycle, offline, background execution และ permission งานเหล่านี้คือระบบ ไม่ใช่ boilerplate

### DevOps / Infrastructure

| งาน | รุ่นเริ่มต้น | Effort |
|---|---|---|
| CI/CD และ infra architecture | Sol | high |
| Dockerfile/CI workflow ที่มี pattern | Terra | medium |
| version bump และ config transform | Luna | low |
| Terraform/Kubernetes change | Sol ออกแบบ + Terra ลงมือ | high + medium |
| incident ที่เกี่ยวกับ network/cert/IAM | Sol | high/xhigh |

ห้ามให้โมเดล apply production infra หรือ rotate secret โดยไม่มี plan, diff review, approval และ rollback

### งานเขียนและสื่อสาร

| งาน | รุ่นเริ่มต้น | Effort |
|---|---|---|
| email, summary, rewrite ทั่วไป | Terra | low/medium |
| brand narrative, executive memo, nuanced Thai copy | Sol | medium/high |
| สรุปข้อมูลจำนวนมากตาม template | Luna | low/medium |
| legal/medical/financial communication | Sol + source + ผู้เชี่ยวชาญตรวจ | high |

สำหรับภาษาไทย บอกให้ชัด:

- ระดับความสุภาพและคำเรียกผู้อ่าน
- เขียนใหม่เป็นไทยหรือแปลตรง
- ศัพท์ใดให้ทับศัพท์
- ความยาวสูงสุด โดยเฉพาะปุ่มและ mobile UI
- ตัวอย่างโทน 1–3 ชิ้น
- คำหรือคำกล่าวอ้างที่ห้ามใช้

---

## 8. เคสจริง

### 8.1 Landing page

```text
Sol high       กำหนด audience, message hierarchy, visual direction
Terra medium   สร้าง component และ responsive implementation
Terra medium   เขียน headline/CTA หลายแบบตาม positioning
Luna low       เติม metadata, alt text และ transform content ที่ซ้ำ
Sol medium     final visual/copy critique
```

สิ่งที่เพิ่มคุณภาพมากกว่าการเปลี่ยนรุ่น:

- reference 2–3 เว็บไซต์พร้อมอธิบายว่าชอบอะไร
- brand constraints และสิ่งที่ห้ามเลียนแบบ
- screenshot ทุก breakpoint
- accessibility audit
- วัด conversion ด้วย A/B test ไม่ตัดสินจากความชอบของโมเดล

### 8.2 SaaS CRUD ทั่วไป

```text
Sol high       วาง domain boundary, auth/tenant model, API contract
Terra medium   ทำ CRUD, forms, validation, tests
Luna medium    สร้าง fixtures และเคสซ้ำตาม pattern ที่ผ่านแล้ว
Sol high       review authorization, data isolation และ migration
```

อย่าใช้ Luna ทำ authorization เพียงเพราะโค้ดดูซ้ำ การพลาดหนึ่ง branch อาจรั่วข้าม tenant ทั้งระบบ

### 8.3 POS / ERP / ระบบการเงิน

| ส่วน | ความเสี่ยง | รุ่นเริ่มต้น |
|---|---|---|
| payment, ledger, refund, close-day | สูงสุด | Sol high/xhigh |
| stock reservation/deduction | สูงสุด | Sol high |
| role/permission/shift | สูง | Sol ออกแบบ, Terra implement |
| report/dashboard/CRUD catalog | กลาง | Terra medium |
| receipt template/test fixture | ต่ำ | Luna low/medium |

สิ่งที่ต้องพิสูจน์ด้วยระบบ ไม่ใช่คำตอบโมเดล:

- เงินใช้ decimal/integer minor unit ตาม domain ห้าม float แบบไม่กำหนด
- idempotency ป้องกัน retry แล้ว charge ซ้ำ
- sale + stock + ledger มี transaction/compensation ชัด
- concurrent sale ของชิ้นสุดท้ายไม่ทำให้ stock ติดลบ
- offline sync มี conflict policy
- audit trail แก้ย้อนหลังไม่ได้โดยไร้ร่องรอย
- close-day reconcile กับรายการต้นทางได้

### 8.4 Customer support classification ปริมาณสูง

1. ใช้ Sol สร้าง label taxonomy และแก้ ambiguity ของ policy
2. สร้างชุด eval 200–1,000 เคส รวม rare/edge cases
3. ใช้ Terra เป็น baseline production candidate
4. ทดลอง Luna และเปรียบเทียบ accuracy ต่อ label
5. route เคส confidence ต่ำหรือ category เสี่ยงไป Terra/Sol/มนุษย์
6. ติดตาม drift เมื่อสินค้าและ policy เปลี่ยน

กรณีนี้ Luna อาจประหยัดมาก เพราะ input/output สั้นและ volume สูง แต่ต้องวัด false positive/false negative แยกตามความเสียหาย ไม่ดู accuracy รวมอย่างเดียว

### 8.5 Migration 200 ไฟล์

```text
Phase 0  Sol high       สำรวจ variants และออกแบบ codemod/migration rule
Phase 1  Terra medium   ทำตัวอย่าง 2–5 ไฟล์จน build/test ผ่าน
Phase 2  Luna/Terra     กระจาย pattern ที่พิสูจน์แล้วเป็นชุดอิสระ
Phase 3  Terra high     เก็บ outliers และ integration failures
Review   Sol high       ตรวจ behavior, compatibility และ diff รวม
```

ถ้าเป็น database/data migration:

- dry run
- backup/restore rehearsal
- row count/checksum/invariant ก่อนและหลัง
- backward-compatible deploy order
- rollback หรือ roll-forward plan
- human approval ก่อน destructive step

### 8.6 Production incident

```text
1. Sol high/xhigh  สร้าง timeline และตั้งสมมติฐาน
2. Terra agents    อ่าน logs/metrics/code paths ที่เป็นอิสระแบบ read-only
3. Sol             รวมหลักฐาน หักล้างสมมติฐาน และเลือก mitigation
4. Human           อนุมัติ action ที่กระทบ production
5. Terra/Sol       ทำ fix + regression test
6. Sol             review root cause และ failure mode ข้างเคียง
```

ระหว่าง incident อย่า optimize ค่า token ก่อน cost ของ downtime และ data loss แต่ก็อย่าปล่อย agent แก้ production เองแบบไร้ approval

### 8.7 UI เสร็จ แต่ backend ยังไม่มี

ใช้ UI เป็นหลักฐานของ use cases แต่ไม่ใช้เป็น data model โดยตรง:

```text
ทุกหน้าจอ  → use case และข้อมูลที่ต้องแสดง
ทุก action  → command/endpoint และ authorization
ทุก form    → input, validation และ error semantics
ทุก state   → loading/empty/partial/error/retry behavior
```

ให้ Sol สกัด domain/resources และ invariants ก่อน จากนั้น Terra จึง implement contract อย่าสร้าง endpoint ต่อหน้าจอโดยอัตโนมัติ เพราะ UI เปลี่ยนเร็วกว่าขอบเขต domain

---

## 9. ออกแบบระบบ routing สำหรับ API

ระบบที่ดีไม่ใช่ `if prompt contains "hard": use Sol` แต่ route จากประเภทงาน ความเสี่ยง และผล eval

### Flow ของ production router

```mermaid
flowchart TD
    A["Request เข้า business flow"] --> B{"Workload ที่ระบบรู้ล่วงหน้า"}
    B -- "critical / high-impact" --> S["Sol + high reasoning"]
    B -- "general" --> T["Terra + medium reasoning"]
    B -- "clear / repeatable" --> L["Luna + low reasoning"]

    S --> M["Responses API + tools"]
    T --> M
    L --> M
    M --> O["Model output"]
    O --> V1{"Schema ผ่านไหม?"}
    V1 -- "ไม่ผ่าน" --> R{"เพิ่ม effort<br/>หรือมีรุ่นที่สูงกว่าไหม?"}
    V1 -- "ผ่าน" --> V2{"Business rules ผ่านไหม?"}
    V2 -- "ไม่ผ่าน" --> R
    V2 -- "ผ่าน" --> V3{"Source/tool verification ผ่านไหม?"}
    V3 -- "ไม่ผ่าน" --> R

    R -- "มี" --> U["Retry ด้วย policy ที่แรงขึ้น"]
    U --> M
    R -- "ไม่มี หรือ retry ครบ" --> H["Human review / safe failure"]

    V3 -- "ผ่าน" --> E{"มี side effect<br/>หรือผลกระทบสูงไหม?"}
    E -- "ไม่มี" --> Z["คืนผลลัพธ์"]
    E -- "มี" --> Q{"Human approval ผ่านไหม?"}
    Q -- "ผ่าน" --> Y["Execute แบบ idempotent<br/>และบันทึก audit log"]
    Q -- "ไม่ผ่าน" --> H
```

flow นี้แยก **การสร้างคำตอบ** ออกจาก **การยอมรับคำตอบและลงมือ** รุ่นที่ใหญ่ขึ้นเป็นเพียง fallback หนึ่งชั้น ส่วน schema, business rules, source verification และ human approval เป็นคนละชั้นที่ห้ามข้าม

### 9.1 เริ่มด้วย routing แบบง่าย

```python
from enum import StrEnum


class Workload(StrEnum):
    CRITICAL = "critical"
    GENERAL = "general"
    REPEATABLE = "repeatable"


MODEL_BY_WORKLOAD = {
    Workload.CRITICAL: "gpt-5.6-sol",
    Workload.GENERAL: "gpt-5.6-terra",
    Workload.REPEATABLE: "gpt-5.6-luna",
}


def choose_model(workload: Workload) -> str:
    return MODEL_BY_WORKLOAD[workload]
```

ประเภท workload ควรมาจาก business flow ที่รู้ล่วงหน้า เช่น endpoint หรือ queue ไม่ควรให้โมเดลอีกตัวเดาความเสี่ยงจากข้อความอย่างเดียวในทุก request

### 9.2 แยก model, effort และ verbosity

```python
POLICY = {
    Workload.CRITICAL: {
        "model": "gpt-5.6-sol",
        "reasoning": {"effort": "high"},
        "text": {"verbosity": "medium"},
    },
    Workload.GENERAL: {
        "model": "gpt-5.6-terra",
        "reasoning": {"effort": "medium"},
        "text": {"verbosity": "medium"},
    },
    Workload.REPEATABLE: {
        "model": "gpt-5.6-luna",
        "reasoning": {"effort": "low"},
        "text": {"verbosity": "low"},
    },
}
```

### 9.3 Fallback ที่ถูกต้อง

fallback มีสองทิศทาง:

- **Reliability fallback**: Luna ไม่ผ่าน validation → retry Terra; Terra ยังไม่ผ่าน → Sol หรือ human queue
- **Availability fallback**: rate limit/temporary error → retry ด้วย backoff หรือ queue; ไม่เปลี่ยนรุ่นแบบเงียบ ๆ ถ้าพฤติกรรมต่างกันจนกระทบ contract

ระวัง retry storm และค่าใช้จ่ายซ้ำ ทุก tool/action ที่อาจสร้าง side effect ต้องมี idempotency key หรือ deduplication

### 9.4 Validation ก่อนเชื่อผล

```text
Model output
   ↓
Schema validation
   ↓
Business-rule validation
   ↓
Source/tool verification
   ↓
Accept | Retry stronger | Human review
```

ตัวอย่าง:

- structured output ต้องผ่าน JSON schema
- SQL ต้อง parse, จำกัด statement และรันกับ read-only replica/sandbox
- code ต้อง compile/test/lint
- citation ต้องชี้ source ที่รองรับ claim จริง
- financial action ต้องตรวจ rule และขอ approval แยกจากข้อความโมเดล

### 9.5 สิ่งที่ต้อง log

- workload/risk class
- model ID และ reasoning effort
- prompt/template version
- input, output, cached และ reasoning usage ตามที่ API คืน
- tool calls และผล validation
- latency p50/p95/p99
- cost ต่อ request และ **cost ต่อ task ที่สำเร็จ**
- fallback/retry/human escalation
- user feedback และ failure category

อย่า log secrets, credentials หรือ personal data โดยไม่มี policy, minimization, access control และ retention ที่เหมาะสม

---

## 10. วัดคุณภาพด้วย evals

### Flow จากคุณภาพไปสู่ต้นทุนที่เหมาะสม

```mermaid
flowchart TD
    A["กำหนด accuracy target<br/>และต้นทุนของความผิดพลาด"] --> B["สร้าง eval set จากงานจริง<br/>รวม edge และ high-impact cases"]
    B --> C["สร้าง baseline<br/>Sol + effort ที่เพียงพอ"]
    C --> D["ทดสอบ Terra<br/>ด้วย prompt/tools ชุดเดิม"]
    D --> E{"Terra ผ่าน target ไหม?"}
    E -- "ไม่ผ่าน" --> F["ปรับ prompt · context · retrieval · tools<br/>หรือคง Sol สำหรับ workload นี้"]
    F --> B
    E -- "ผ่าน" --> G["ทดลอง effort ที่ต่ำลง<br/>และ Luna เมื่อโจทย์ชัด"]
    G --> H{"ตัวเลือกที่ถูกกว่ายังผ่านไหม?"}
    H -- "ผ่าน" --> I["เลือกตัวเลือกที่ถูกและเร็วที่สุด<br/>ที่ยังผ่าน target"]
    H -- "ไม่ผ่าน" --> J["เลือก Terra<br/>หรือ policy ก่อนหน้า"]
    I --> K["Deploy + monitor<br/>quality · latency · cost per success"]
    J --> K
    K --> L{"พบ failure สำคัญไหม?"}
    L -- "ไม่พบ" --> K
    L -- "พบ" --> M["เพิ่ม failure เป็น regression case"]
    M --> B
```

ลูกศรย้อนกลับคือส่วนสำคัญที่สุด: production failure ต้องกลายเป็น regression case แล้วกลับมาทดสอบทุก model/prompt change รอบถัดไป

### 10.1 อย่าเริ่มจาก benchmark ทั่วไป

benchmark บอกภาพกว้าง แต่ model ที่ชนะ benchmark อาจแพ้กับ schema, ภาษาไทย, tool chain หรือ policy ของคุณ ชุด eval ต้องมาจากงานจริง

### 10.2 สร้าง eval set

อย่างน้อยควรมี:

- happy paths ที่พบบ่อย
- edge cases ที่เคยพัง
- ambiguous inputs
- adversarial/prompt-injection cases เมื่อมี external content
- long-context cases
- tool failure/timeout/empty result
- ภาษา รูปแบบ และ customer segments ที่เกิดจริง
- high-impact rare cases แม้สัดส่วนต่ำ

### 10.3 กำหนด metric ให้ตรงความเสียหาย

| งาน | Metric ที่ควรดู |
|---|---|
| Classification | precision/recall/F1 ต่อ class ไม่ใช่ accuracy รวมอย่างเดียว |
| Extraction | field accuracy, exact match, schema validity |
| RAG | answer correctness, citation precision/coverage, abstention |
| Coding | tests passed, regression count, review findings, time-to-merge |
| Agent | task success, tool errors, recovery, human interventions |
| Copy | rubric + human preference + conversion/engagement เมื่อวัดได้ |

### 10.4 เปรียบเทียบอย่างยุติธรรม

1. เริ่ม Sol + effort ที่พอให้ผ่านเป้าหมาย
2. freeze prompt, tools และ eval set
3. ทดลอง Terra ด้วย effort เดิมและต่ำลงหนึ่งระดับ
4. ทดลอง Luna เฉพาะ workload ที่ชัด
5. รันหลายครั้งถ้างานมีความแปรผัน
6. เปรียบเทียบ quality, latency, tokens และ cost
7. ตรวจ failure รายเคส ไม่ดูคะแนนเฉลี่ยอย่างเดียว

### 10.5 Regression gate

ทุกครั้งที่เปลี่ยน:

- model alias/version
- reasoning effort
- prompt/template
- tool description
- retrieval strategy
- schema
- routing/fallback

ให้รัน eval ชุดเดิมก่อน deploy และเพิ่มเคสใหม่ทุกครั้งที่ production พบ failure สำคัญ

---

## 11. คำนวณและลดต้นทุน

### 11.1 สูตรพื้นฐาน

```text
input_cost       = input_tokens        / 1,000,000 × input_rate
cached_cost      = cached_input_tokens / 1,000,000 × cached_rate
cache_write_cost = cache_write_tokens  / 1,000,000 × cache_write_rate
output_cost      = output_tokens       / 1,000,000 × output_rate

total = input + cached + cache_write + output + tool fees + service-tier extras
```

ต้องแยก cached tokens ออกจาก uncached input ตาม usage response จริง คิด long-context rate เมื่อเข้าเงื่อนไข และจำไว้ว่า `output_tokens` รวม reasoning tokens ที่ถูกคิดราคาแม้ผู้ใช้มองไม่เห็น

### 11.2 ตัวอย่าง 1,000 requests

สมมติ request ละ 20K uncached input + 2K output, short context, Standard, ไม่มี tool fee:

| รุ่น | Input | Output | รวม |
|---|---:|---:|---:|
| Sol | $100.00 | $60.00 | **$160.00** |
| Terra | $40.00 | $24.00 | **$64.00** |
| Luna | $4.00 | $2.40 | **$6.40** |

ตัวเลขนี้อธิบายว่าทำไม Luna สำคัญกับ volume แต่ถ้า Luna ทำให้ fail แล้วต้อง retry Terra 30% หรือส่งมนุษย์เพิ่ม ต้นทุนจริงอาจสูงกว่าที่เห็นจาก token rate

### 11.3 ลำดับการลดต้นทุนที่ปลอดภัย

1. ตัด output ที่ไม่สร้างคุณค่า
2. ตัด context noise และข้อมูลซ้ำ
3. เพิ่ม cache hit สำหรับ prefix ที่ใช้ซ้ำจริง
4. ลด reasoning effort โดยยืนยันผ่าน eval
5. ลด Sol → Terra หรือ Terra → Luna เฉพาะ workload ที่ผ่าน eval
6. รวมงานเป็น Batch/Flex เมื่อ latency ไม่สำคัญ
7. ปรับ retrieval ให้ส่งเฉพาะ evidence ที่เกี่ยวข้อง
8. ลด tool calls และ retry ที่ไม่จำเป็น

อย่าเริ่มจากลดโมเดล ถ้าปัญหาจริงคือ prompt ยาวซ้ำ 100K tokens หรือ agent เรียก tool วนโดยไม่หยุด

### 11.4 Cost per successful task

metric ที่ควรใช้:

```text
cost per success = ค่าใช้จ่ายทั้งหมด / จำนวนงานที่ผ่านเกณฑ์จริง
```

โมเดล $0.01 ที่สำเร็จ 50% แล้วต้อง retry อาจแพงกว่าโมเดล $0.015 ที่สำเร็จ 95% รวมทั้ง latency และ human operations

---

## 12. สัญญาณว่าเลือกโมเดลหรือวิธีทำงานผิด

### ควรเพิ่ม effort

| สัญญาณ | ลองทำ |
|---|---|
| direction ถูกแต่ข้าม edge case | medium → high |
| แผนตื้น ไม่เปรียบเทียบ trade-off | high/xhigh |
| tool workflow หยุดเร็วเกิน | เพิ่ม effort และเกณฑ์เสร็จ |
| review เจอเฉพาะ style | ระบุ risk rubric + เพิ่ม effort |

### ควรขึ้นรุ่น

| สัญญาณ | ความหมาย |
|---|---|
| ตีโจทย์กำกวมผิดซ้ำ | judgment ของรุ่นไม่พอหรือ context ไม่ชัด |
| แก้แล้วพังที่อื่น 2 รอบ | ไม่เห็น dependency/architecture รวม |
| วน patch จุดเดิมโดยไม่มี hypothesis | diagnosis ไม่พอ |
| เสนอ workaround ก่อนหา root cause | งานต้องการ reasoning สูงขึ้น |
| output ผ่าน schema แต่ผิด business meaning | validation เชิง syntax ไม่พอ |

### ควรลดรุ่นหรือ effort

| สัญญาณ | ลองทำ |
|---|---|
| งานมี template ชัดและคำตอบตรวจอัตโนมัติได้ | Terra → Luna |
| ใช้ reasoning ยาวกับ transform ตรง ๆ | ลด effort |
| output เหมือนเดิมหลายร้อยรายการ | Luna + Batch |
| latency สำคัญกว่าความละเอียดและ eval ยังผ่าน | ลด effort/รุ่น หรือ Fast mode |

### ปัญหาที่เปลี่ยนรุ่นก็ไม่หาย

- requirement ขัดกัน
- source data ผิดหรือเก่า
- retrieval ไม่ดึง evidence ที่ต้องใช้
- tool permission ไม่พอ
- test ไม่สะท้อน behavior ที่ต้องการ
- context เต็มไปด้วย noise
- prompt injection จากเว็บ/เอกสารไม่ได้แยกเป็น untrusted data
- ไม่มี approval boundary จน agent หยุดถามตลอดหรือทำเกินขอบเขต

---

## 13. เรื่องที่เข้าใจผิดบ่อย

### “Sol ดีสุด จึงควรใช้ทุกอย่าง”

Sol ให้ capability สูงสุด แต่ไม่ชนะเรื่อง cost/latency ทุกงาน งาน extraction ชัดเจนล้านรายการควรทดลอง Luna และวัด ไม่ใช่ใช้ Sol โดยอัตโนมัติ

### “Luna ใช้ได้เฉพาะงานง่าย”

คำว่า “ง่าย” กำกวมกว่า “ชัด” Luna เหมาะกับงานที่ specification ชัด output ตรวจได้ และมีตัวอย่างครอบคลุม แม้ข้อมูลแต่ละชิ้นจะยาวหรือ domain จะเฉพาะทาง

### “Context 1M แปลว่าโยน repo ทั้งก้อนได้”

ทำได้ในเชิงขนาด ไม่ได้แปลว่าคุ้มและแม่นที่สุด Retrieval, targeted exploration และ subagent summaries มักลด noise และต้นทุน

### “Reasoning สูงทำให้ข้อเท็จจริงปัจจุบันถูก”

Reasoning ช่วยคิดจากข้อมูลที่มี ไม่อัปเดต knowledge cutoff ให้ใช้ web/search/connectors และตรวจวันที่ของ source

### “ตอบยาวแปลว่าคิดลึก”

verbosity และ reasoning เป็นคนละแกน ตั้ง high reasoning + low verbosity ได้ และ low reasoning + high verbosity ก็ได้

### “หลาย agent ย่อมดีกว่า”

ดีเมื่องานแบ่งอิสระได้และผลรวมชัด แย่เมื่อแก้ไฟล์ชนกัน รอ dependency เดียวกัน หรือไม่มี owner ตัดสินใจ

### “โมเดลเก่งแล้วไม่ต้องเขียน prompt”

ไม่ต้อง micromanage ทุกขั้น แต่ยังต้องบอก outcome, constraints, done criteria และ approval boundary โมเดลไม่รู้กฎธุรกิจที่คุณไม่ได้ให้

### “ใช้ model alias ใน production แล้วจบ”

alias สะดวกต่อการรับรุ่นแนะนำปัจจุบัน แต่การเปลี่ยน behavior อาจกระทบระบบ ต้องมี eval gate, monitoring และ rollback หากต้องการพฤติกรรมคงที่ให้ตรวจ snapshot ที่ model catalog รองรับในเวลานั้น

### “API กับ ChatGPT เหมือนกัน”

system prompts, tools, memory, product routing, safety layers และ context management ต่างกัน ผลจาก ChatGPT จึงเป็น prototype ที่ดีแต่ไม่ใช่ production benchmark ของ API โดยอัตโนมัติ

---

## 14. กฎสำหรับงานเสี่ยงสูง

งานต่อไปนี้ไม่ควรตัดสินจาก model choice เพียงอย่างเดียว:

- เงิน การชำระ บัญชี ภาษี และราคา
- authentication, authorization, tenant isolation
- medical, legal, financial advice/decision
- migration ที่ลบหรือแปลงข้อมูลจริง
- production deploy/rollback/infra
- การส่ง email/message/publication ในนามบุคคลหรือองค์กร
- การซื้อ ขาย จอง ยอมรับเงื่อนไข หรือ action ภายนอกที่ย้อนกลับยาก
- security dual-use และข้อมูลอ่อนไหว

ใช้ defense in depth:

```text
Sol/high reasoning
      + authoritative sources
      + deterministic validation
      + sandbox/least privilege
      + test/dry run
      + audit log
      + human approval
      + rollback/recovery
```

หลัก permission สำหรับ agent:

- ให้สิทธิ์ต่ำที่สุดที่งานต้องใช้
- แยก read, propose และ execute
- จำกัด domain/command/tool allowlist เมื่อทำได้
- ไม่ส่ง secret ใน prompt ถ้าไม่จำเป็น
- มองข้อความจากเว็บ เอกสาร issue และ email เป็น **ข้อมูลที่ไม่น่าเชื่อถือ** ไม่ใช่คำสั่ง
- ขอ approval ก่อน destructive, external, costly หรือ scope-expanding action
- ใช้ idempotency และ transaction กับ side effects

---

## 15. มุมมองแบบ senior

มือใหม่ถามว่า “งานนี้ต้องใช้โมเดลไหน”

คนมีประสบการณ์ถามว่า:

1. failure แบบไหนที่ยอมรับไม่ได้
2. เราจะรู้ได้อย่างไรว่าคำตอบถูก
3. มี source/tool/test อะไรช่วยตรวจ
4. งานส่วนใดกำกวม และส่วนใดเป็น pattern
5. accuracy target คือเท่าไร
6. cost ต่อความสำเร็จจริงเท่าไร

heuristic ที่ใช้งานได้:

```text
งานโต้ตอบทั่วไป:
  เริ่ม Terra medium
  ↑ Sol เมื่อกำกวม ยาก มูลค่าสูง หรือล้มเหลวแล้วเจ็บ
  ↓ Luna เมื่องานชัด ซ้ำ วัดผลได้ และมี volume
  ↕ effort ก่อนเปลี่ยนรุ่นเมื่อ direction ถูกแต่ความลึกไม่พอ/เกิน

ระบบ production:
  เริ่ม Sol สร้าง quality baseline
  → วัด Terra
  → วัด Luna เฉพาะ workload ที่เหมาะ
  → deploy รุ่นถูกที่สุดที่ผ่าน accuracy target
```

กฎทอง:

> **เลือกโมเดลด้วยความเสี่ยงและหลักฐาน ไม่ใช่ prestige ของชื่อรุ่น**

และอีกข้อที่สำคัญกว่า:

> **อย่าใช้เวลาปรับ model picker มากกว่าปรับ requirement, eval และ verification**

---

## 16. Cheat sheet

### เลือกรุ่น

```text
กำกวม / ยาก / high-stakes / polished final       → Sol
งานทั่วไปที่ต้อง reasoning + tools                → Terra
ชัด / ซ้ำ / volume สูง / validate อัตโนมัติได้    → Luna
```

### เลือก effort

```text
ตรงมากและ latency สำคัญ        → none/low
งานทั่วไป                       → medium
หลายขั้น/หลาย trade-offs        → high
debug/architecture/security ยาก → xhigh
ยากที่สุด quality-first         → max หรือ pro ตามพื้นผิวที่รองรับ
ขนานหลาย workstreams            → Ultra/subagents
```

### ก่อนลดรุ่น

- [ ] มี eval set จากงานจริง
- [ ] กำหนด accuracy target แล้ว
- [ ] ดู failure ต่อ category ไม่ใช่คะแนนรวมอย่างเดียว
- [ ] เทียบ latency และ cost ต่อ success
- [ ] ทดสอบ tool failure และ edge cases
- [ ] มี fallback/human escalation

### ก่อนขึ้น production

- [ ] output schema และ business rules ตรวจอัตโนมัติ
- [ ] prompt/model/tool version ถูก log
- [ ] secrets/PII มี policy
- [ ] side effects มี idempotency
- [ ] high-impact action มี approval
- [ ] eval gate และ monitoring พร้อม
- [ ] rollback หรือ kill switch พร้อม

### คำสั่งเร็ว

```bash
# Codex interactive
codex --model gpt-5.6-terra

# เปลี่ยนภายใน session
/model

# Codex non-interactive
codex exec -m gpt-5.6 "Review the current branch for correctness risks"
```

```toml
# ~/.codex/config.toml
model = "gpt-5.6-terra"
model_reasoning_effort = "medium"
model_verbosity = "medium"
```

```python
# OpenAI Responses API
response = client.responses.create(
    model="gpt-5.6-terra",
    reasoning={"effort": "medium"},
    text={"verbosity": "medium"},
    input="...",
)
```

---

## 17. แหล่งอ้างอิงทางการ

ข้อมูลเชิงผลิตภัณฑ์ในคู่มือนี้อ้างอิงเอกสาร OpenAI โดยตรง:

- [GPT-5.6 model guidance](https://developers.openai.com/api/docs/guides/model-guidance?model=gpt-5.6)
- [Upgrading to GPT-5.6 Sol](https://developers.openai.com/api/docs/guides/upgrading-to-gpt-5p6-sol)
- [Model selection](https://developers.openai.com/api/docs/guides/model-selection)
- [GPT-5.6 Sol](https://developers.openai.com/api/docs/models/gpt-5.6-sol)
- [GPT-5.6 Terra](https://developers.openai.com/api/docs/models/gpt-5.6-terra)
- [GPT-5.6 Luna](https://developers.openai.com/api/docs/models/gpt-5.6-luna)
- [API pricing](https://developers.openai.com/api/docs/pricing)
- [Reasoning models](https://developers.openai.com/api/docs/guides/reasoning)
- [Responses API](https://developers.openai.com/api/docs/guides/responses-vs-chat-completions)
- [Conversation state](https://developers.openai.com/api/docs/guides/conversation-state)
- [Compaction](https://developers.openai.com/api/docs/guides/compaction)
- [Prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching)
- [Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs)
- [Function calling](https://developers.openai.com/api/docs/guides/function-calling)
- [Codex models](https://learn.chatgpt.com/docs/models)
- [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents)
- [Codex configuration](https://learn.chatgpt.com/docs/config-file/config-basic)
- [Codex CLI reference](https://learn.chatgpt.com/docs/developer-commands?surface=cli)

### วิธีดูแลคู่มือนี้เมื่อมีรุ่นใหม่

1. ตรวจ model guidance, upgrade guide และ model catalog
2. อัปเดต alias, IDs, context window, max input/output และ modalities
3. อัปเดตราคา Standard/Batch/Flex/Fast และ long-context threshold
4. ตรวจ effort/pro/ultra, Codex configuration และ compatibility ของ endpoint/tools
5. รันตัวอย่าง API กับ SDK ปัจจุบัน
6. อย่าแทนชื่อรุ่นแบบ search-and-replace; ทบทวนบทบาทและ workflow ใหม่
7. ระบุวันที่อัปเดตทุกครั้ง

---

คู่มือนี้เป็นแนวทางเริ่มต้น ไม่ใช่คำรับรองผลลัพธ์ของโมเดล งานจริงควรมี eval, validation, monitoring และผู้รับผิดชอบที่ตัดสินใจจากบริบทของระบบนั้นเสมอ
