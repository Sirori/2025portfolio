import Image from "next/image";

const Header = () => {
  return (
    <header>
      <div>
        <Image src="/layout/logo.svg" alt={"홈"} />
      </div>
    </header>
  );
};

export default Header;
