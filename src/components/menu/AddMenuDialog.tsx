"use client";

import { useRef } from "react";
import { X } from "lucide-react";
import { MenuForm } from "./MenuForm";

interface AddMenuDialogProps {
  triggerLabel: string;
}

export function AddMenuDialog({ triggerLabel }: AddMenuDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  function closeDialog() {
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        type="button"
        className="button categoryButton mt-5"
        onClick={() => dialogRef.current?.showModal()}
      >
        {triggerLabel}
      </button>

      <dialog
        ref={dialogRef}
        className="addMenuDialog"
        aria-labelledby="add-menu-title"
        aria-describedby="add-menu-description"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog();
        }}
      >
        <div className="addMenuDialogHeader">
          <div>
            <h2 id="add-menu-title">Add New Dish</h2>
            <p id="add-menu-description">
              Add a new dish to your restaurant menu.
            </p>
          </div>
          <button
            type="button"
            className="addMenuDialogClose"
            aria-label="Close dialog"
            onClick={closeDialog}
          >
            <X size={18} strokeWidth={1.8} />
          </button>
        </div>
        <MenuForm onCancel={closeDialog} />
      </dialog>
    </>
  );
}
