import {
  BookmarkIcon,
  BookOpenIcon,
  BooksIcon,
  UserListIcon,
} from "@phosphor-icons/react";
import { format } from "date-fns";
import Image from "next/image";

export interface UserInfo {
  name: string;
  avatar_url: string;
  created_at: string;
  pages_read: number;
  books_reviewed: number;
  authors_read: number;
  most_read_category: string;
}

interface UserStatsProps {
  data: UserInfo;
}

export function UserStats({ data }: UserStatsProps) {
  const {
    authors_read,
    avatar_url,
    books_reviewed,
    created_at,
    most_read_category,
    name,
    pages_read,
  } = data;

  return (
    <div className="border-l border-gray-700 w-[308px] flex flex-col items-center h-fit">
      <div className="flex flex-col items-center justify-center gap-5">
        <div className="w-[72px] h-[72px] rounded-full overflow-hidden flex bg-gradient-to-b from-[#7FD1CC] to-[#9694F5] p-[1px]">
          <Image
            className="object-cover rounded-full"
            src={avatar_url}
            width={72}
            height={72}
            alt=""
          />
        </div>
        <div className="text-center">
          <p className="font-bold text-gray-100 text-heading-md leading-short">
            {name}
          </p>
          <span className="text-sm text-gray-400 leading-base">
            membro desde {format(created_at, "yyyy")}
          </span>
        </div>
      </div>
      <span className="w-8 h-1 bg-gradient-to-r from-[#7FD1CC] to-[#9694F5] block rounded-full mt-8 mb-8" />
      <div className="flex flex-col gap-10 py-5">
        <div className="flex items-center gap-5">
          <BookOpenIcon width={32} height={32} className="text-green-100" />
          <div>
            <h2 className="font-bold text-gray-200 text-heading-xs leading-short">
              {pages_read}
            </h2>
            <span className="text-sm text-gray-300 leading-base">
              Páginas lidas
            </span>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <BooksIcon width={32} height={32} className="text-green-100" />
          <div>
            <h2 className="font-bold text-gray-200 text-heading-xs leading-short">
              {books_reviewed}
            </h2>
            <span className="text-sm text-gray-300 leading-base">
              Livros avaliados
            </span>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <UserListIcon width={32} height={32} className="text-green-100" />
          <div>
            <h2 className="font-bold text-gray-200 text-heading-xs leading-short">
              {authors_read}
            </h2>
            <span className="text-sm text-gray-300 leading-base">
              Autores lidos
            </span>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <BookmarkIcon width={32} height={32} className="text-green-100" />
          <div>
            <h2 className="font-bold text-gray-200 text-heading-xs leading-short">
              {most_read_category}
            </h2>
            <span className="text-sm text-gray-300 leading-base">
              Categoria mais lida
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
