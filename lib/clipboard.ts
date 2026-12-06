export async function copyText(text: string): Promise<boolean> {
 if (typeof window === "undefined") return false;

 if (window.isSecureContext && navigator.clipboard?.writeText) {
 try {
 await navigator.clipboard.writeText(text);
 return true;
 } catch {}
 }

 const field = document.createElement("textarea");
 field.value = text;
 field.style.position = "fixed";
 field.style.top = "0";
 field.style.left = "0";
 field.style.width = "1px";
 field.style.height = "1px";
 field.style.opacity = "0";
 field.style.fontSize = "16px";
 document.body.appendChild(field);
 field.focus();
 field.select();
 field.setSelectionRange(0, field.value.length);

 let copied = false;
 try {
 copied = document.execCommand("copy");
 } catch {}
 field.remove();
 if (copied) return true;

 // iOS Safari often needs a contenteditable selection rather than a textarea.
 const editable = document.createElement("div");
 editable.contentEditable = "true";
 editable.textContent = text;
 editable.style.position = "fixed";
 editable.style.top = "0";
 editable.style.left = "0";
 editable.style.opacity = "0";
 editable.style.fontSize = "16px";
 document.body.appendChild(editable);

 const range = document.createRange();
 range.selectNodeContents(editable);
 const selection = window.getSelection();
 selection?.removeAllRanges();
 selection?.addRange(range);
 editable.focus();

 try {
 copied = document.execCommand("copy");
 } catch {}
 selection?.removeAllRanges();
 editable.remove();
 return copied;
}
