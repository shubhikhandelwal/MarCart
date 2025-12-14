function Container({ children }) {
    return (
      <div className="bg-[#0f0e15] w-screen overflow-x-hidden overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          {children}
        </div>
      </div>
    );
  }
  export default Container