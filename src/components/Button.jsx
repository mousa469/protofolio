function Button({ text, bgColor }) {
  return (
    <button className="align-self-start bg-transparent text-light px-5 py-3 rounded-1 border border-white ">
      {text}
    </button>
  );
}

export default Button;
