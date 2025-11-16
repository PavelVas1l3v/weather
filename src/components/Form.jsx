const Form = ({getWeather}) => {


    const handleClickSubmit=e =>{
        e.preventDefault();//отменяет
        const city = e.currentTarget.city.value;
        getWeather(city);

    }
    return (
        <form onSubmit={handleClickSubmit}>
            <input type="text" name="city" placeholder="City" />
            <button type={"submit"}>Get weather</button>
        </form>
    );
};

export default Form;