
import styles from './App.module.css'
import React, { useState } from "react";

function App() {


        const [value, setValue] = useState('')
        const [list, setList] = useState([])
        const [error, setError] = useState('')

        const isValueValied = value.length >= 3


        const onInputButtonClick = () => {
            const promptValue = prompt('Введите значение')
            console.log(promptValue)

            if (promptValue === null) return
            if (promptValue.length < 3){
                setError('Введенное значение должно содержать минимум 3 символа')
                setValue('')
            } else {
                setValue(promptValue)
                setError('')
            }


        }

        const onAddButtonClick = () => {
             if (!isValueValied) return;

    const newItem = {
      id: Date.now(),
      value: value,
      createdAt: new Date()
    };

    setList(prevList => [...prevList, newItem]);
    setValue('');
    setError('');
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
        }



  return (
     <div className={styles.app}>
    <h1 className={styles.pageHeading}>Ввод значения</h1>
    <p className={styles.noMarginText}>
      Текущее значение <code>value</code>: "<output className={styles.currentValue}>{value}</output>"
    </p>
    {error && <div className={styles.error}>{error}</div>}
    <div className={styles.buttonsContainer}>
      <button className={styles.button} onClick ={onInputButtonClick}>Ввести новое</button>
      <button className={styles.button} disabled = {!isValueValied} onClick = {onAddButtonClick}>Добавить в список</button>
    </div>
    <div className={styles.listContainer}>
      <h2 className={styles.listHeading}>Список:</h2>
      {list.length === 0 ? (
                    <p className={styles.noMarginText}>Нет добавленных элементов</p>
                ) : (
                    <ul className={styles.list}>
                        {list.map(item => (
                            <li key={item.id} className={styles.listItem}>
                                {item.value}
                                <br />
                                <small>Создано: {formatDate(item.createdAt)}</small>
                            </li>
                        ))}
                    </ul>
                )}
    </div>
  </div>
  );
}

export default App;
