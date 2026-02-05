import Link from "next/link";
import { GridWrapper } from "./GridWrapper";

export function Footer(): JSX.Element {
  return (
    <>
      <div className="relative max-w-7xl border-border-primary/50">
        <GridWrapper>
          <div className="max-w-6xl px-4 py-8 lg:mx-auto lg:px-4 xl:px-0">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <Link className="inline-block text-2xl" href="/">
                🥤
              </Link>
              <p className="max-w-md leading-6 text-gray-500">
                사이다와콜라의 이야기
                <br />
                사회보장법 변호사
              </p>
              <p className="text-sm text-gray-500">
                © {new Date().getFullYear()} 사이다와콜라
              </p>
            </div>
          </div>
        </GridWrapper>
      </div>
      <div className="relative h-8 w-full [background-image:linear-gradient(45deg,theme(colors.border-primary)_12.50%,transparent_12.50%,transparent_50%,theme(colors.border-primary)_50%,theme(colors.border-primary)_62.50%,transparent_62.50%,transparent_100%)] [background-size:5px_5px]"></div>
    </>
  );
}
