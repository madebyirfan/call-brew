import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Image from "next/image";
import { ItemTypeResponse } from "@/types/collections/item";
import { getItemImageUrl } from "@/lib/helpers";

interface ItemModalProps {
  item: ItemTypeResponse;
  onClose: () => void;
  open: boolean;
}

const ItemModal = ({ item, onClose, open }: ItemModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="w-full max-w-2xl mx-4 sm:mx-auto bg-white rounded-lg p-6 sm:p-8 overflow-y-auto max-h-[90vh]"
      >
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#4B2E2E]">
            {item.name}
          </DialogTitle>
          <DialogDescription className="text-gray-600 mt-2">
            {item.description}
          </DialogDescription>
        </DialogHeader>

        <div className="w-full mt-4 border border-gray-200 rounded-lg bg-white flex items-center justify-center overflow-hidden">
          <Image
            src={getItemImageUrl(item)}
            alt={item.name}
            width={800}
            height={500}
            className="max-w-full h-auto object-contain"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ItemModal;
