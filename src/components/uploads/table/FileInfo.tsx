import { Checkbox } from "@/components/ui/checkbox";
import { TableCell } from "@/components/ui/table";
import Image from "next/image";

interface FileInfoProps {
  title: string;
  type: string;
  size: string;
}

export const FileInfo: React.FC<FileInfoProps> = ({ title, type, size }) => (
  <TableCell className=" flex gap-3 items-center">
    <Checkbox className="mr-2" aria-label="file check-box" />
    <Image
      src={`/icons/${type}-icon.png`}
      alt={`${type}-ion`}
      width={40}
      height={40}
      quality={100}
    />
    <div>
      <h2 className=" text-[#101828] text-sm font-medium">{title}</h2>
      <span className=" text-[#475467] text-sm font-normal"> {size}</span>
    </div>
  </TableCell>
);
