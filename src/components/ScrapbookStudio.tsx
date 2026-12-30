
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { PointerEvent as ReactPointerEvent } from "react";
import "./ScrapbookStudio.css";

// STICKERS
import bubble from "../assets/about/scrapbook/stickers/bubble.png";
import cherry from "../assets/about/scrapbook/stickers/cherry.png";
import seashell from "../assets/about/scrapbook/stickers/seashell.png";
import strawberry from "../assets/about/scrapbook/stickers/strawberry.png";
import tulip from "../assets/about/scrapbook/stickers/tulip.png";

// PAPER
import paper1 from "../assets/about/scrapbook/paper/paper-1.png";
import paper2 from "../assets/about/scrapbook/paper/paper-2.png";
import paper3 from "../assets/about/scrapbook/paper/paper-3.png";
import paper4 from "../assets/about/scrapbook/paper/paper-4.png";
import paper5 from "../assets/about/scrapbook/paper/paper-5.png";

// TAPE
import tape1 from "../assets/about/scrapbook/tape/tape-1.png";
import tape2 from "../assets/about/scrapbook/tape/tape-2.png";
import tape3 from "../assets/about/scrapbook/tape/tape-3.png";
import tape4 from "../assets/about/scrapbook/tape/tape-4.png";

const STORAGE_KEY = "jessie-scrapbook-layout-v2";


type DecorationType = "paper" | "sticker" | "tape";

type AnchorId =
  | "intro-paper"
  | "photo-collage"
  | "education"
  | "interests"
  | "high-school"
  | "university"
  | "interest-0"
  | "interest-1"
  | "interest-2"
  | "interest-3"
  | "interest-4";

type Decoration = {
  id: number;
  type: DecorationType;
  name: string;
  src: string;
  x: number;
  y: number;
  width: number;
  rotation: number;
  order: number;
  anchor: AnchorId;
};

type Note = {
  id: number;
  text: string;
  x: number;
  y: number;
  font: string;
  size: number;
  color: string;
  anchor: AnchorId;
};

const libraries = {
  paper: [
    { name: "Paper 1", src: paper1 },
    { name: "Paper 2", src: paper2 },
    { name: "Paper 3", src: paper3 },
    { name: "Paper 4", src: paper4 },
    { name: "Paper 5", src: paper5 },
  ],
  sticker: [
    { name: "Bubble", src: bubble },
    { name: "Cherry", src: cherry },
    { name: "Seashell", src: seashell },
    { name: "Strawberry", src: strawberry },
    { name: "Tulip", src: tulip },
  ],
  tape: [
    { name: "Tape 1", src: tape1 },
    { name: "Tape 2", src: tape2 },
    { name: "Tape 3", src: tape3 },
    { name: "Tape 4", src: tape4 },
  ],
};

const fonts = [
  { name: "DM Sans", value: '"DM Sans", sans-serif' },
  { name: "Fraunces", value: '"Fraunces", serif' },
  { name: "Caveat", value: '"Caveat", cursive' },
];

export default function ScrapbookStudio() {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<DecorationType>("paper");

  const [decorations, setDecorations] = useState<Decoration[]>([]);
  const [selectedDecoration, setSelectedDecoration] = useState<number | null>(null);

  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNote, setSelectedNote] = useState<number | null>(null);

  const currentDecoration = decorations.find(
    (item) => item.id === selectedDecoration
  );

  const currentNote = notes.find((note) => note.id === selectedNote);


  const [layoutLoaded, setLayoutLoaded] = useState(false);

  const [activeAnchor, setActiveAnchor] =
  useState<AnchorId>("intro-paper");

  const [anchorElements, setAnchorElements] = useState<
  Partial<Record<AnchorId, HTMLElement>>
>({});

  useEffect(() => {
    const anchors: AnchorId[] = [
        "intro-paper",
        "photo-collage",
        "education",
        "interests",
        "high-school",
        "university",
        "interest-0",
        "interest-1",
        "interest-2",
        "interest-3",
        "interest-4",
        ];

  const elements: Partial<Record<AnchorId, HTMLElement>> = {};

  anchors.forEach((anchor) => {
    const element = document.querySelector<HTMLElement>(
      `[data-scrapbook-anchor="${anchor}"]`
    );

    if (element) {
      elements[anchor] = element;
    }
  });

  setAnchorElements(elements);
    }, []);

  const fileInputRef = useRef<HTMLInputElement>(null);

    // Load the saved layout when the editor first opens

    useEffect(() => {
    try {
        const savedLayout = localStorage.getItem(STORAGE_KEY);

        if (savedLayout) {
        const layout = JSON.parse(savedLayout);

        const loadedDecorations: Decoration[] = Array.isArray(layout.decorations)
            ? layout.decorations
            : [];

        // Find existing education papers in creation order
        const educationPapers = loadedDecorations
            .filter((item) => item.type === "paper" && item.anchor === "education")
            .sort((a, b) => a.id - b.id);

        // Find existing interests papers in creation order
        const interestPapers = loadedDecorations
            .filter((item) => item.type === "paper" && item.anchor === "interests")
            .sort((a, b) => a.id - b.id);

        // Move only the paper decorations to their individual cards
        const migratedDecorations = loadedDecorations.map((item) => {
            if (item.type !== "paper") return item;

            if (item.anchor === "education") {
            const index = educationPapers.findIndex(
                (paper) => paper.id === item.id
            );

            if (index === 0) return { ...item, anchor: "high-school" as AnchorId };
            if (index === 1) return { ...item, anchor: "university" as AnchorId };
            }

            if (item.anchor === "interests") {
            const index = interestPapers.findIndex(
                (paper) => paper.id === item.id
            );

            if (index >= 0 && index <= 4) {
                return {
                ...item,
                anchor: `interest-${index}` as AnchorId,
                };
            }
            }

            return item;
        });

        setDecorations(migratedDecorations);

        setNotes(
            Array.isArray(layout.notes) ? layout.notes : []
        );
        }
    } catch (error) {
        console.error("Could not load saved scrapbook layout:", error);
    } finally {
        setLayoutLoaded(true);
    }
    }, []);


    // Automatically save whenever decorations or notes change
    useEffect(() => {
    if (!layoutLoaded) return;

    try {
        localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
            decorations,
            notes,
        })
        );
    } catch (error) {
        console.error("Could not save scrapbook layout:", error);
    }
    }, [decorations, notes, layoutLoaded]);

  function addDecoration(
    type: DecorationType,
    asset: { name: string; src: string }
  ) {
    const id = Date.now();

    const existingOfType = decorations.filter(
        (item) => item.type === type && item.anchor === activeAnchor
    );

    const defaults = {
        paper: { x: 5, y: 5, width: 90 },
        sticker: { x: 65, y: 15, width: 25 },
        tape: { x: 35, y: 5, width: 20 },
        };

    const position = defaults[type];

    const newDecoration: Decoration = {
      id,
      type,
      name: asset.name,
      src: asset.src,
      x: position.x + existingOfType.length * 3,
      y: position.y + existingOfType.length * 3,
      width: position.width,
      rotation: 0,
      order: existingOfType.length,
      anchor: activeAnchor,
    };

    setDecorations((previous) => [...previous, newDecoration]);
    setSelectedDecoration(id);
    setSelectedNote(null);
  }

  function updateDecoration(id: number, changes: Partial<Decoration>) {
    setDecorations((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, ...changes } : item
      )
    );
  }

  function deleteDecoration() {
    setDecorations((previous) =>
      previous.filter((item) => item.id !== selectedDecoration)
    );
    setSelectedDecoration(null);
  }

  function changeLayer(direction: "forward" | "backward") {
    if (!currentDecoration) return;

    const sameType = decorations.filter(
        (item) =>
            item.type === currentDecoration.type &&
            item.anchor === currentDecoration.anchor
        );

    const highest = Math.max(...sameType.map((item) => item.order));
    const lowest = Math.min(...sameType.map((item) => item.order));

    updateDecoration(currentDecoration.id, {
      order:
        direction === "forward"
          ? highest + 1
          : lowest - 1,
    });
  }

  function dragDecoration(
    event: ReactPointerEvent<HTMLImageElement>,
    item: Decoration
    ) {
    if (!editing) return;

    event.preventDefault();
    event.stopPropagation();

    setSelectedDecoration(item.id);
    setSelectedNote(null);

    const anchorElement = event.currentTarget.closest(
    ".studio-paper-layer, .studio-tape-layer, .studio-sticker-layer, .studio-notes"
    )?.parentElement;

    if (!anchorElement) return;

    const rect = anchorElement.getBoundingClientRect();

    const startX = event.clientX;
    const startY = event.clientY;

    const originalX = item.x;
    const originalY = item.y;

    const move = (e: PointerEvent) => {
        updateDecoration(item.id, {
        x: originalX + ((e.clientX - startX) / rect.width) * 100,
        y: originalY + ((e.clientY - startY) / rect.height) * 100,
        });
    };

    const stop = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", stop);
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
    }




  
  function addText() {
    const id = Date.now();

    setNotes((previous) => [
      ...previous,
      {
        id,
        text: "Double-click to edit me!",
        x: 10,
        y: 10,
        font: '"Caveat", cursive',
        size: 24,
        color: "#29445A",
        anchor: activeAnchor,
      },
    ]);

    setSelectedNote(id);
    setSelectedDecoration(null);
  }

  // EXPORT LAYOUT
  const exportLayout = () => {
    const layout = {
      version: 2,
      exportedAt: new Date().toISOString(),
      decorations,
      notes,
    };

    const blob = new Blob(
      [JSON.stringify(layout, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `scrapbook-layout-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;

    link.click();
    URL.revokeObjectURL(url);
  };

  // LOAD LAYOUT
  const handleLoadLayout = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    try {
      const fileContents = await file.text();
      const layout = JSON.parse(fileContents);

      if (
        !layout ||
        !Array.isArray(layout.decorations) ||
        !Array.isArray(layout.notes)
      ) {
        throw new Error("Invalid scrapbook layout file.");
      }

      setDecorations(layout.decorations);
      setNotes(layout.notes);
      setSelectedDecoration(null);
      setSelectedNote(null);

      alert("Your scrapbook layout has been restored!");
    } catch (error) {
      console.error("Could not load scrapbook layout:", error);
      alert("Couldn't load this file. Please choose a valid scrapbook backup.");
    } finally {
      event.target.value = "";
    }
  };


  function updateNote(id: number, changes: Partial<Note>) {
    setNotes((previous) =>
      previous.map((note) =>
        note.id === id ? { ...note, ...changes } : note
      )
    );
  }

  function deleteNote() {
    setNotes((previous) =>
      previous.filter((note) => note.id !== selectedNote)
    );
    setSelectedNote(null);
  }

  function dragNote(
  event: ReactPointerEvent<HTMLDivElement>,
  note: Note
) {
  if (!editing) return;

  event.preventDefault();
  event.stopPropagation();

  setSelectedNote(note.id);
  setSelectedDecoration(null);

    const anchorElement = event.currentTarget.closest(
    ".studio-paper-layer, .studio-tape-layer, .studio-sticker-layer, .studio-notes"
    )?.parentElement;

  if (!anchorElement) return;

  const rect = anchorElement.getBoundingClientRect();

  const startX = event.clientX;
  const startY = event.clientY;

  const originalX = note.x;
  const originalY = note.y;

  const move = (e: PointerEvent) => {
    updateNote(note.id, {
      x: originalX + ((e.clientX - startX) / rect.width) * 100,
      y: originalY + ((e.clientY - startY) / rect.height) * 100,
    });
  };

  const stop = () => {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", stop);
  };

  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", stop);
}




const renderAnchorLayer = (anchor: AnchorId) => {
  const anchorElement = anchorElements[anchor];
  if (!anchorElement) return null;

  const anchorDecorations = decorations.filter(
    (item) => item.anchor === anchor
  );

  const anchorNotes = notes.filter(
    (note) => note.anchor === anchor
  );

  const renderType = (type: DecorationType) =>
    anchorDecorations
      .filter((item) => item.type === type)
      .map((item) => (
        <img
          key={item.id}
          src={item.src}
          alt={item.name}
          className={`studio-decoration ${item.type} ${
            selectedDecoration === item.id
              ? "studio-decoration-selected"
              : ""
          }`}
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
            width: `${item.width}%`,
            transform: `rotate(${item.rotation}deg)`,
            zIndex: item.order + 1,
            pointerEvents: editing ? "auto" : "none",
          }}
          onPointerDown={(event) => dragDecoration(event, item)}
          onClick={() => {
            if (!editing) return;
            setSelectedDecoration(item.id);
            setSelectedNote(null);
          }}
        />
      ));

  return createPortal(
    <>
      <div className="studio-paper-layer">
        {renderType("paper")}
      </div>

      <div className="studio-tape-layer">
        {renderType("tape")}
      </div>

      <div className="studio-sticker-layer">
        {renderType("sticker")}
      </div>

      <div className={`studio-notes ${editing ? "is-editing" : ""}`}>
        {anchorNotes.map((note) => (
          <div
            key={note.id}
            className={`studio-note ${
              selectedNote === note.id ? "studio-note-selected" : ""
            }`}
            style={{
              left: `${note.x}%`,
              top: `${note.y}%`,
              fontFamily: note.font,
              fontSize: `${note.size}px`,
              color: note.color,
              pointerEvents: editing ? "auto" : "none",
            }}
            onPointerDown={(event) => dragNote(event, note)}
            onDoubleClick={() => {
              if (!editing) return;

              const updatedText = prompt("Edit your note:", note.text);

              if (updatedText !== null) {
                updateNote(note.id, { text: updatedText });
              }
            }}
          >
            {note.text}
          </div>
        ))}
      </div>
    </>,
    anchorElement
  );
};


  return (
    <>
      
    {renderAnchorLayer("intro-paper")}
    {renderAnchorLayer("photo-collage")}
    {renderAnchorLayer("education")}
    {renderAnchorLayer("interests")}

    {renderAnchorLayer("high-school")}
    {renderAnchorLayer("university")}

    {renderAnchorLayer("interest-0")}
    {renderAnchorLayer("interest-1")}
    {renderAnchorLayer("interest-2")}
    {renderAnchorLayer("interest-3")}
    {renderAnchorLayer("interest-4")}


      {/* FLOATING STUDIO BUTTON */}
      {import.meta.env.DEV && (
        <button
            className="studio-toggle"
            onClick={() => setOpen(!open)}
        >
            ✿ Studio
        </button>
        )}

      {/* EDITOR PANEL */}
      {import.meta.env.DEV && open && (
        <aside className="studio-panel">
          <div className="studio-header">
            <h3>Scrapbook Studio ✿</h3>
            <button onClick={() => setOpen(false)}>×</button>
          </div>

          <div className="studio-backup-actions">
            <button
                type="button"
                className="studio-backup-button"
                onClick={exportLayout}
            >
                <span>↓</span> Export Layout
            </button>

            <button
                type="button"
                className="studio-backup-button"
                onClick={() => fileInputRef.current?.click()}
            >
                <span>↑</span> Load Layout
            </button>

            <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleLoadLayout}
                style={{ display: "none" }}
            />
            </div>

          <p>Decorate your page directly on the canvas.</p>

          <button
            className="studio-action"
            onClick={() => {
              if (editing) {
                setEditing(false);
                setSelectedDecoration(null);
                setSelectedNote(null);
              } else {
                setEditing(true);
              }
            }}
          >
            {editing ? "Finish editing" : "Enable editing"}
          </button>

          <hr />

          <h4>Add decorations</h4>

          <div className="studio-controls">
            <label htmlFor="studio-anchor">Attach decorations to:</label>

            
            <select
            id="studio-anchor"
            value={activeAnchor}
            onChange={(e) => setActiveAnchor(e.target.value as AnchorId)}
            >
            <option value="intro-paper">Introduction paper</option>
            <option value="photo-collage">Photo collage</option>
            <option value="education">Education section</option>
            <option value="high-school">High school card</option>
            <option value="university">University card</option>
            <option value="interests">Interests section</option>
            <option value="interest-0">Interest card 1</option>
            <option value="interest-1">Interest card 2</option>
            <option value="interest-2">Interest card 3</option>
            <option value="interest-3">Interest card 4</option>
            <option value="interest-4">Interest card 5</option>
            </select>

            </div>

          <div className="studio-tabs">
            {(["paper", "sticker", "tape"] as DecorationType[]).map(
              (type) => (
                <button
                  key={type}
                  className={activeTab === type ? "active" : ""}
                  onClick={() => setActiveTab(type)}
                >
                  {type === "paper"
                    ? "Paper"
                    : type === "sticker"
                    ? "Stickers"
                    : "Tape"}
                </button>
              )
            )}
          </div>

          <div className="studio-library">
            {libraries[activeTab].map((asset) => (
              <button
                key={asset.name}
                className="studio-asset"
                onClick={() => addDecoration(activeTab, asset)}
                title={`Add ${asset.name}`}
              >
                <img src={asset.src} alt="" />
                <span>{asset.name}</span>
              </button>
            ))}
          </div>

          <hr />

          <h4>Text decorations</h4>
          <button className="studio-action" onClick={addText}>
            + Add text
          </button>

          {currentDecoration && (
            <div className="studio-controls">
              <h4>{currentDecoration.name}</h4>

                {/* POSITION X */}
                <label>
                Horizontal position: {currentDecoration.x.toFixed(0)}%
                </label>
                <input
                type="range"
                min="-50"
                max="150"
                value={currentDecoration.x}
                onChange={(e) =>
                    updateDecoration(currentDecoration.id, {
                    x: Number(e.target.value),
                    })
                }
                />

                {/* POSITION Y */}
                <label>
                Vertical position: {currentDecoration.y.toFixed(0)}%
                </label>
                <input
                type="range"
                min="-50"
                max="150"
                value={currentDecoration.y}
                onChange={(e) =>
                    updateDecoration(currentDecoration.id, {
                    y: Number(e.target.value),
                    })
                }
                />

                {/* WIDTH */}
                <label>
                Width: {currentDecoration.width}%
                </label>
                <input
                type="range"
                min="5"
                max="200"
                value={currentDecoration.width}
                onChange={(e) =>
                    updateDecoration(currentDecoration.id, {
                    width: Number(e.target.value),
                    })
                }
                />

                {/* ROTATION */}
                <label>
                Rotation: {currentDecoration.rotation}°
                </label>
                <input
                type="range"
                min="-180"
                max="180"
                value={currentDecoration.rotation}
                onChange={(e) =>
                    updateDecoration(currentDecoration.id, {
                    rotation: Number(e.target.value),
                    })
                }
                />

              <div className="studio-layer-controls">
                <button onClick={() => changeLayer("backward")}>
                  Send backward
                </button>
                <button onClick={() => changeLayer("forward")}>
                  Bring forward
                </button>
              </div>

              <button className="studio-delete" onClick={deleteDecoration}>
                Delete decoration
              </button>
            </div>
          )}

          {currentNote && (
            <div className="studio-controls">
              <h4>Edit text</h4>

              <label>Text</label>
              <textarea
                value={currentNote.text}
                onChange={(e) =>
                  updateNote(currentNote.id, { text: e.target.value })
                }
              />

              <label>Font</label>
              <select
                value={currentNote.font}
                onChange={(e) =>
                  updateNote(currentNote.id, { font: e.target.value })
                }
              >
                {fonts.map((font) => (
                  <option key={font.name} value={font.value}>
                    {font.name}
                  </option>
                ))}
              </select>

              <label>Font size: {currentNote.size}px</label>
              <input
                type="range"
                min="12"
                max="60"
                value={currentNote.size}
                onChange={(e) =>
                  updateNote(currentNote.id, {
                    size: Number(e.target.value),
                  })
                }
              />

              <label>Text colour</label>
              <input
                type="color"
                value={currentNote.color}
                onChange={(e) =>
                  updateNote(currentNote.id, { color: e.target.value })
                }
              />

              <button className="studio-delete" onClick={deleteNote}>
                Delete text
              </button>
            </div>
          )}

          <hr />

          <p className="studio-tip">
            Enable editing to move decorations. Select an item to resize,
            rotate or change its layer. Paper stays behind your page content.
          </p>
        </aside>
      )}
    </>
  );
}
