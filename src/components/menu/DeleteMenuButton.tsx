"use client"
import { useDeleteMenu } from "@/hook/useMenu";
import { X } from "lucide-react";

export default function DeleteMenuButton({menuId}:{menuId:number}) {
    const { deleteMenu } = useDeleteMenu();
    function handleDelete() {
    if (window.confirm("Are you sure you want to delete this dish?")) {
      deleteMenu(menuId);
    }
  }
  return (
    <button className="absolute text-amber-50 top-2 right-2 z-10 cursor-pointer hover:text-red-400 hover:scale-120"
            type="button"
            aria-label="Delete dish"
            onClick={handleDelete}>
      <X size={18} strokeWidth={1.8} />
    </button>
  )
}
