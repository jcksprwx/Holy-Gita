import json
import os
from collections import defaultdict

RAW_DIR = "scripts/raw_gita"
OUT_DIR = "public/data"
CHAPTERS_DIR = os.path.join(OUT_DIR, "chapters")

os.makedirs(CHAPTERS_DIR, exist_ok=True)

with open(os.path.join(RAW_DIR, "chapters.json"), encoding="utf-8") as f:
    chapters_raw = json.load(f)

with open(os.path.join(RAW_DIR, "verse.json"), encoding="utf-8") as f:
    verses_raw = json.load(f)

with open(os.path.join(RAW_DIR, "translation.json"), encoding="utf-8") as f:
    translations_raw = json.load(f)

with open(os.path.join(RAW_DIR, "commentary.json"), encoding="utf-8") as f:
    commentaries_raw = json.load(f)

# Curated philosophical topics & key teachings per chapter (1-18)
CHAPTER_TOPICS = {
    1: {
        "topic": "Moral Dilemma & Despondency",
        "hindi_name": "अर्जुनविषादयोग",
        "key_teachings": [
            "Recognizing inner conflict when duty and personal attachment collide",
            "Vulnerability and honest questioning as the starting point of wisdom",
            "Surrendering pride and seeking guidance from a wise mentor"
        ]
    },
    2: {
        "topic": "Immortal Soul & Selfless Action",
        "hindi_name": "सांख्ययोग",
        "key_teachings": [
            "The true Self (Atman) is eternal, indestructible, and beyond physical birth and death",
            "Nishkama Karma: focus on sincere effort without attachment to outcomes",
            "Equanimity (Samatva) in success and failure is true Yoga"
        ]
    },
    3: {
        "topic": "Path of Selfless Action (Karma Yoga)",
        "hindi_name": "कर्मयोग",
        "key_teachings": [
            "Action is inevitable; perform duties as an offering for the welfare of all",
            "Lead by example so society follows a path of integrity",
            "Desire and anger are the primary obstacles to clarity"
        ]
    },
    4: {
        "topic": "Transcendental Knowledge & Action",
        "hindi_name": "ज्ञानकर्मसंन्यासयोग",
        "key_teachings": [
            "Seeing inaction in action and action in inaction through wisdom",
            "Approaching realized teachers with humility, inquiry, and service",
            "Spiritual knowledge purifies past conditioning like fire"
        ]
    },
    5: {
        "topic": "Renunciation Through Action",
        "hindi_name": "कर्मसंन्यासयोग",
        "key_teachings": [
            "True renunciation is internal detachment, not merely abandoning responsibilities",
            "The wise see the same divine presence in all beings equally",
            "Inner peace arises from mastering impulse and letting go of ego"
        ]
    },
    6: {
        "topic": "Science of Meditation (Dhyana Yoga)",
        "hindi_name": "ध्यानयोग",
        "key_teachings": [
            "The mind can be your greatest friend or your worst enemy",
            "Moderation in sleep, food, work, and rest supports steady meditation",
            "Consistent practice (Abhyasa) and detachment (Vairagya) calm the restless mind"
        ]
    },
    7: {
        "topic": "Knowledge & Realization",
        "hindi_name": "ज्ञानविज्ञानयोग",
        "key_teachings": [
            "Both intellectual understanding (Jnana) and lived realization (Vijnana) matter",
            "The Divine permeates all elements of nature and consciousness",
            "Four types of seekers turn toward the Divine in different stages of life"
        ]
    },
    8: {
        "topic": "The Imperishable Absolute",
        "hindi_name": "अक्षरब्रह्मयोग",
        "key_teachings": [
            "Whatever state of mind one cultivates throughout life shapes one's final awareness",
            "Steady remembrance and disciplined practice lead beyond fear",
            "Cosmic cycles of creation and dissolution rest in the Imperishable"
        ]
    },
    9: {
        "topic": "Sovereign Knowledge & Devotion",
        "hindi_name": "राजविद्याराजगुह्ययोग",
        "key_teachings": [
            "Even the simplest offering given with pure love is accepted",
            "Transform everyday actions into sacred offerings",
            "No seeker who takes a sincere step forward is ever lost"
        ]
    },
    10: {
        "topic": "Divine Manifestations (Vibhuti)",
        "hindi_name": "विभूतियोग",
        "key_teachings": [
            "Every spark of excellence, beauty, and strength reflects the Infinite",
            "Cultivating virtues like clarity, patience, non-violence, and steadiness",
            "Seeing unity behind the diversity of the universe"
        ]
    },
    11: {
        "topic": "The Cosmic Vision (Vishwarupa)",
        "hindi_name": "विश्वरूपदर्शनयोग",
        "key_teachings": [
            "Human perception is limited; humility before the vastness of existence",
            "Time (Kala) transforms all things; become an instrument of dharma",
            "Pure devotion grants insight beyond intellectual fear"
        ]
    },
    12: {
        "topic": "Path of Devotion (Bhakti Yoga)",
        "hindi_name": "भक्तियोग",
        "key_teachings": [
            "Loving devotion and selfless service make the spiritual path accessible to all",
            "Qualities of an ideal person: compassion, freedom from malice, forgiveness, and balance",
            "Step-by-step ladder of spiritual practice from meditation to letting go of results"
        ]
    },
    13: {
        "topic": "Field & Knower of the Field",
        "hindi_name": "क्षेत्रक्षेत्रज्ञविभागयोग",
        "key_teachings": [
            "Distinguishing the body-mind instrument (Kshetra) from the observing consciousness (Kshetrajna)",
            "True knowledge consists of humility, non-harming, patience, and clarity",
            "The witness consciousness remains untouched by changing circumstances"
        ]
    },
    14: {
        "topic": "The Three Gunas (Qualities of Nature)",
        "hindi_name": "गुणत्रयविभागयोग",
        "key_teachings": [
            "Understanding Sattva (clarity), Rajas (restless drive), and Tamas (inertia)",
            "Observing how the three qualities influence thoughts, habits, and moods",
            "Rising above reactivity into steady awareness"
        ]
    },
    15: {
        "topic": "The Supreme Person (Purushottama)",
        "hindi_name": "पुरुषोत्तमयोग",
        "key_teachings": [
            "The metaphor of the inverted Ashvattha tree of worldly entanglement",
            "Detachment cuts through illusion to reveal our true source",
            "Consciousness illuminates the sun, moon, and mind alike"
        ]
    },
    16: {
        "topic": "Divine & Destructive Tendencies",
        "hindi_name": "दैवासुरसम्पद्विभागयोग",
        "key_teachings": [
            "Cultivating fearlessness, truthfulness, compassion, and self-restraint",
            "The three gates to self-destruction: unchecked greed, anger, and lust",
            "Using wisdom and ethical principles as a compass for choices"
        ]
    },
    17: {
        "topic": "Threefold Faith & Lifestyle",
        "hindi_name": "श्रद्धात्रयविभागयोग",
        "key_teachings": [
            "A person's character is shaped by the nature of their faith and values",
            "How food, charity, speech, and austerity fall into Sattvic, Rajasic, or Tamasic patterns",
            "Mindful speech: truthful, pleasant, beneficial, and non-agitating"
        ]
    },
    18: {
        "topic": "Liberation & Synthesis of Yoga",
        "hindi_name": "मोक्षसंन्यासयोग",
        "key_teachings": [
            "True renunciation is giving up selfish attachment to results, not giving up duty",
            "Work aligned with one's authentic nature becomes a path to inner freedom",
            "Where wisdom and determined action unite, clarity and prosperity follow"
        ]
    }
}

# Build lookup tables
translations_by_verse = defaultdict(list)
for t in translations_raw:
    lang_code = "en" if t.get("lang") == "english" else ("hi" if t.get("lang") == "hindi" else t.get("lang"))
    translations_by_verse[t["verse_id"]].append({
        "id": t["id"],
        "language": lang_code,
        "author": t.get("authorName", "Unknown"),
        "text": (t.get("description") or "").strip(),
        "source": "gita/gita (Public Domain JSON Archive)",
        "license": "The Unlicense (Public Domain)",
        "verification_status": "verified"
    })

SELECTED_COMMENTARY_AUTHORS = {
    ("english", "Swami Sivananda"),
    ("hindi", "Swami Chinmayananda"),
    ("hindi", "Swami Ramsukhdas"),
    ("sanskrit", "Sri Shankaracharya"),
}

commentaries_by_verse = defaultdict(list)
for c in commentaries_raw:
    key = (c.get("lang"), c.get("authorName"))
    if key in SELECTED_COMMENTARY_AUTHORS:
        lang_code = "en" if c.get("lang") == "english" else ("hi" if c.get("lang") == "hindi" else "sa")
        commentaries_by_verse[c["verse_id"]].append({
            "id": c["id"],
            "language": lang_code,
            "author": c.get("authorName", "Unknown"),
            "text": (c.get("description") or "").strip(),
            "source": "gita/gita (Public Domain JSON Archive)",
            "license": "The Unlicense (Public Domain)",
            "verification_status": "verified"
        })

# Group verses by chapter
verses_by_chapter = defaultdict(list)
for v in verses_raw:
    verses_by_chapter[v["chapter_number"]].append(v)

# Build chapters-meta.json
chapters_meta = []
for ch in sorted(chapters_raw, key=lambda x: x["chapter_number"]):
    cnum = ch["chapter_number"]
    extra = CHAPTER_TOPICS[cnum]
    actual_verses = sorted(verses_by_chapter[cnum], key=lambda x: x["verse_order"])
    chapters_meta.append({
        "chapter_number": cnum,
        "sanskrit_name": ch["name"].strip(),
        "hindi_name": extra["hindi_name"],
        "english_name": ch["name_translation"].strip(),
        "transliterated_name": ch["name_transliterated"].strip(),
        "name_meaning": ch["name_meaning"].strip(),
        "philosophical_topic": extra["topic"],
        "summary_en": ch["chapter_summary"].strip(),
        "summary_hi": ch["chapter_summary_hindi"].strip(),
        "key_teachings": extra["key_teachings"],
        "verses_count": ch["verses_count"],
        "actual_verse_entries": len(actual_verses),
    })

with open(os.path.join(OUT_DIR, "chapters-meta.json"), "w", encoding="utf-8") as f:
    json.dump(chapters_meta, f, ensure_ascii=False, indent=2)

# Build per-chapter files and search index
search_index = []
total_verses_written = 0

for cnum in range(1, 19):
    ch_verses = sorted(verses_by_chapter[cnum], key=lambda x: x["verse_order"])
    out_verses = []
    for v in ch_verses:
        vid = v["id"]
        vnum = v["verse_number"]
        v_trans = translations_by_verse.get(vid, [])
        v_comms = commentaries_by_verse.get(vid, [])

        # Pick primary EN & HI for search index
        en_primary = next((t["text"] for t in v_trans if t["language"] == "en" and "Sivananda" in t["author"]), "")
        if not en_primary:
            en_primary = next((t["text"] for t in v_trans if t["language"] == "en"), "")
        hi_primary = next((t["text"] for t in v_trans if t["language"] == "hi"), "")

        verse_obj = {
            "id": f"BG{cnum}.{vnum}",
            "numeric_id": vid,
            "chapter_number": cnum,
            "verse_number": vnum,
            "verse_order": v["verse_order"],
            "sanskrit": (v.get("text") or "").strip(),
            "transliteration": (v.get("transliteration") or "").strip(),
            "word_meanings": (v.get("word_meanings") or "").strip(),
            "translations": v_trans,
            "commentaries": v_comms,
            "audio": {
                "recitation_url": f"https://cdn.jsdelivr.net/gh/gita/gita@main/data/verse_recitation/{cnum}/{vnum}.mp3",
                "recitation_source": "gita/gita verse_recitation (Public Domain)",
                "recitation_license": "The Unlicense",
                "has_recorded_audio": True
            },
            "sources": [
                {
                    "name": "gita/gita Public Domain Dataset",
                    "url": "https://github.com/gita/gita",
                    "license": "The Unlicense"
                }
            ],
            "verification_status": "verified"
        }
        out_verses.append(verse_obj)
        total_verses_written += 1

        search_index.append({
            "id": f"BG{cnum}.{vnum}",
            "c": cnum,
            "v": vnum,
            "s": (v.get("text") or "").strip().replace("\n", " "),
            "tr": (v.get("transliteration") or "").strip().replace("\n", " "),
            "en": en_primary,
            "hi": hi_primary,
            "wm": (v.get("word_meanings") or "").strip()[:220]
        })

    with open(os.path.join(CHAPTERS_DIR, f"{cnum}.json"), "w", encoding="utf-8") as f:
        json.dump(out_verses, f, ensure_ascii=False)

with open(os.path.join(OUT_DIR, "search-index.json"), "w", encoding="utf-8") as f:
    json.dump(search_index, f, ensure_ascii=False)

print(f"Done! Wrote {len(chapters_meta)} chapters, {total_verses_written} verses, search-index size: {os.path.getsize(os.path.join(OUT_DIR, 'search-index.json'))} bytes")
