import { isAdmin } from "@/lib/auth"
import { AddMenuDialog } from "@/components/menu/AddMenuDialog";

export default async function AddButtonFromAdmin({title}: {title:string}) {
    const admin = await isAdmin();
    if(!admin) return null;
  return (
    <AddMenuDialog triggerLabel={title} />
  )
}
