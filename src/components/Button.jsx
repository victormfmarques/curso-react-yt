function Button(props) {
    return (
        <button
        {...props}
        className="bg-[#4F4C63] p-2 rounded-md text-white"
        {...props.children}
        />
    )
}

export default Button;