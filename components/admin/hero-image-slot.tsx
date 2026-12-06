"use client";

import { useActionState, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import Image from "next/image";
import { clearImage, saveImage, type FormState } from "@/app/portdevfolio/actions";

const ASPECT = 16 / 10;
const OUT_WIDTH = 2400;

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button className="btn btn--solid" type="submit" disabled={pending}>
      <span>{pending ? "Uploading…" : "Upload this framing"}</span>
    </button>
  );
}

export function HeroImageSlot({
  current,
  label,
  hint,
}: {
  current: string;
  label: string;
  hint: string;
}) {
  const [state, action] = useActionState(saveImage, {} as FormState);
  const [clearState, clearAction] = useActionState(clearImage, {} as FormState);
  const formRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const dragRef = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const croppedRef = useRef(false);

  const [source, setSource] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function pick(file: File | null) {
    if (!file) return;
    setSource(URL.createObjectURL(file));
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    croppedRef.current = false;
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    (event.target as HTMLElement).setPointerCapture?.(event.pointerId);
    dragRef.current = {
      x: event.clientX,
      y: event.clientY,
      ox: offset.x,
      oy: offset.y,
    };
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragRef.current) return;
    setOffset({
      x: dragRef.current.ox + (event.clientX - dragRef.current.x),
      y: dragRef.current.oy + (event.clientY - dragRef.current.y),
    });
  }

  function onPointerUp() {
    dragRef.current = null;
  }

  async function cropToFile(): Promise<File | null> {
    const image = imageRef.current;
    const stage = stageRef.current;
    if (!image || !stage) return null;

    const boxW = stage.clientWidth;
    const boxH = stage.clientHeight;
    const cover = Math.max(boxW / image.naturalWidth, boxH / image.naturalHeight);
    const scale = cover * zoom;
    const cropW = boxW / scale;
    const cropH = boxH / scale;
    let sx = (image.naturalWidth - cropW) / 2 - offset.x / scale;
    let sy = (image.naturalHeight - cropH) / 2 - offset.y / scale;
    sx = Math.min(Math.max(0, sx), image.naturalWidth - cropW);
    sy = Math.min(Math.max(0, sy), image.naturalHeight - cropH);

    const canvas = document.createElement("canvas");
    canvas.width = OUT_WIDTH;
    canvas.height = Math.round(OUT_WIDTH / ASPECT);
    const context = canvas.getContext("2d");
    if (!context) return null;
    context.drawImage(image, sx, sy, cropW, cropH, 0, 0, canvas.width, canvas.height);

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/webp", 0.92),
    );
    if (!blob) return null;
    return new File([blob], "hero-crop.webp", { type: "image/webp" });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    if (croppedRef.current || !source) return;
    event.preventDefault();
    const original = inputRef.current?.files?.[0];
    if (!original) return;
    const cropped = await cropToFile();
    if (!cropped || !inputRef.current) return;
    const transfer = new DataTransfer();
    transfer.items.add(cropped);
    inputRef.current.files = transfer.files;
    croppedRef.current = true;
    formRef.current?.requestSubmit();
  }

  return (
    <div className="admin__image admin__image--hero">
      <div className="admin__image-preview" data-empty={!current}>
        {current ? (
          <Image src={current} alt="" fill sizes="132px" />
        ) : (
          <span className="mono">Nothing yet</span>
        )}
      </div>
      <div className="admin__image-body">
        <h4>{label}</h4>
        <p className="admin__hint">{hint}</p>

        <form
          ref={formRef}
          action={action}
          className="admin__image-form"
          onSubmit={handleSubmit}
        >
          <input type="hidden" name="target" value="hero" />
          <input
            ref={inputRef}
            type="file"
            name="file"
            accept="image/*"
            required
            onChange={(event) => pick(event.target.files?.[0] ?? null)}
          />
          {source ? null : <Submit />}
        </form>

        {source ? (
          <div className="cropper">
            <div
              ref={stageRef}
              className="cropper__stage"
              style={{ aspectRatio: ASPECT }}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={imageRef}
                src={source}
                alt=""
                draggable={false}
                style={{
                  transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
                }}
              />
            </div>
            <label className="cropper__zoom">
              <span className="mono">Zoom</span>
              <input
                type="range"
                min={1}
                max={3}
                step={0.01}
                value={zoom}
                onChange={(event) => setZoom(Number(event.target.value))}
              />
            </label>
            <p className="admin__hint">
              Drag the picture to place it, zoom to fit. The frame above is
              exactly what visitors see.
            </p>
            <div className="cropper__actions">
              <button
                className="btn btn--solid"
                type="button"
                onClick={() => formRef.current?.requestSubmit()}
              >
                <span>Upload this framing</span>
              </button>
              <button
                className="admin__link-btn"
                type="button"
                onClick={() => {
                  setSource(null);
                  setZoom(1);
                  setOffset({ x: 0, y: 0 });
                  if (inputRef.current) inputRef.current.value = "";
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        ) : null}

        {state.error ? (
          <p className="admin__error" role="alert">
            {state.error}
          </p>
        ) : null}
        {current ? (
          <form action={clearAction}>
            <input type="hidden" name="target" value="hero" />
            <button className="admin__link-btn" type="submit">
              Remove image
            </button>
          </form>
        ) : null}
        {clearState.error ? (
          <p className="admin__error" role="alert">
            {clearState.error}
          </p>
        ) : null}
      </div>
    </div>
  );
}
