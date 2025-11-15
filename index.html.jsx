import React, { useState, useEffect } from 'react';

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwFwbkTdeIkt_pb5Rb71BWpt1EZtAN_uarcmvYFKprfDIbKc4yXbERuzLvqt9C2oPAE/exec'; // Замените на ваш URL

const TestInvApp = () => {
  const [stage, setStage] = useState('welcome');
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [currentBlock, setCurrentBlock] = useState(0);
  const [answers, setAnswers] = useState({});
  const [blockStartTime, setBlockStartTime] = useState(Date.now());
  const [blockTimes, setBlockTimes] = useState({});
  const [results, setResults] = useState(null);

  const blocks = [
    {
      title: 'БЛОК 1: Понимание стоимости товаров',
      questions: [
        {
          id: 1,
          text: 'Что дороже: 1 кг кофе или 1 кг матча?',
          options: ['Кофе дороже', 'Матча дороже', 'Примерно одинаково', 'Зависит от поставщика'],
          correct: 'B'
        },
        {
          id: 2,
          text: 'Какое расхождение существеннее: недостача 0,5 кг кофе или недостача 0,5 кг молока?',
          options: ['Кофе существеннее (в 18 раз дороже)', 'Молоко существеннее', 'Одинаково существенны', 'Оба незначительны'],
          correct: 'A'
        },
        {
          id: 3,
          text: 'Расположите товары по убыванию стоимости: сливки, молоко, альтернативное молоко',
          options: ['Сливки → Альтернативное молоко → Молоко', 'Альтернативное молоко → Сливки → Молоко', 'Сливки → Молоко → Альтернативное молоко', 'Молоко → Сливки → Альтернативное молоко'],
          correct: 'A'
        },
        {
          id: 4,
          text: 'Что дешевле: 100 стаканов 400 мл или 1 кг сливок?',
          options: ['Стаканы дешевле', 'Сливки дешевле', 'Примерно одинаково', 'Стаканы намного дороже'],
          correct: 'B'
        },
        {
          id: 5,
          text: 'Какая категория товаров самая дорогая в пересчёте на 1 кг?',
          options: ['Молочные продукты (молоко, сливки)', 'Кофе и чай', 'Пюре и сиропы', 'Альтернативное молоко'],
          correct: 'B'
        },
        {
          id: 6,
          text: 'Недостача какого товара критичнее: 10 кг молока или 0,1 кг матча?',
          options: ['Молока (810 руб.)', 'Матча (488 руб.)', 'Одинаково критично', 'Оба некритичны'],
          correct: 'A'
        },
        {
          id: 7,
          text: 'Излишек 50 стаканов 250 мл или недостача 2 кг апельсинового сока - что существеннее?',
          options: ['Недостача сока существеннее (384 руб. против 193,5 руб.)', 'Излишек стаканов существеннее', 'Примерно одинаково', 'Оба незначительны'],
          correct: 'A'
        },
        {
          id: 8,
          text: 'В какой последовательности дешевле: ПП Второе, Классическое Второе, Сэндвич с курицей?',
          options: ['Сэндвич (135) → Второе (155) → ПП Второе (225)', 'Второе (155) → Сэндвич (135) → ПП Второе (225)', 'ПП Второе → Второе → Сэндвич', 'Все примерно одинаково'],
          correct: 'A'
        }
      ]
    },
    {
      title: 'БЛОК 2: Математические расчеты',
      questions: [
        {
          id: 9,
          text: 'Фактический остаток кофе: 13,700 кг. Системный остаток: 13,811 кг. Какая разница?',
          options: ['+0,111 кг (излишек)', '-0,111 кг (недостача)', '+0,211 кг (излишек)', '-0,211 кг (недостача)'],
          correct: 'B'
        },
        {
          id: 10,
          text: 'По факту молока 59,7 кг, в системе 52,6 кг. Сколько нужно приходовать?',
          options: ['5,1 кг', '6,1 кг', '7,1 кг', '8,1 кг'],
          correct: 'C'
        },
        {
          id: 11,
          text: 'В системе стаканов 250 мл: 214 шт. По факту: 199 шт. Это излишек или недостача?',
          options: ['Излишек 15 шт', 'Недостача 15 шт', 'Излишек 14 шт', 'Недостача 14 шт'],
          correct: 'B'
        },
        {
          id: 12,
          text: 'Альтернативное молоко: факт 8,5 кг, система 7,2 кг. Это реалистичные остатки для одной точки?',
          options: ['Да, нормальные остатки для активной точки', 'Нет, слишком много - максимум 12-15 кг на самых активных', 'Нет, слишком мало', 'Невозможно определить'],
          correct: 'A'
        },
        {
          id: 13,
          text: 'Миндальное молоко: факт 3,639 кг, система 3,190 кг, цена 119 р/кг. Какова стоимость излишка?',
          options: ['47,48 руб.', '53,44 руб.', '45,95 руб.', '51,20 руб.'],
          correct: 'B'
        },
        {
          id: 14,
          text: 'Сливки: факт 0,754 кг, система 0,684 кг, цена 205 руб/кг. Стоимость излишка:',
          options: ['12,50 руб.', '14,35 руб.', '15,20 руб.', '16,80 руб.'],
          correct: 'B'
        }
      ]
    },
    {
      title: 'БЛОК 3: Выявление расхождений и пересортов',
      questions: [
        {
          id: 15,
          text: "В системе показан товар 'Маракуйя пюре' - 1,153 кг, но по факту его нет. Что это?",
          options: ['Просто недостача', 'Возможно пересорт, нужно проверить похожие товары', 'Ошибка системы', 'Товар украден'],
          correct: 'B'
        },
        {
          id: 16,
          text: 'В системе: Бомббар энергетик -2 шт. Факт: 4 шт. Общая разница составляет:',
          options: ['2 шт', '4 шт', '6 шт', '-6 шт'],
          correct: 'C'
        },
        {
          id: 17,
          text: 'При инвентаризации обнаружено 5 позиций летнего меню с недостачей. Что нужно сделать?',
          options: ['Списать всё как недостачу', 'Проверить, не было ли это снято с продаж', 'Игнорировать, это старое меню', 'Заказать новую партию'],
          correct: 'B'
        },
        {
          id: 18,
          text: 'Какао смесь: факт 1,093 кг, система 0,719 кг, тара 0,104 кг. Разница 0,374 кг - это примерно:',
          options: ['1 лишняя упаковка', '2 лишние упаковки', '3-4 лишние упаковки', 'Просто часть открытой упаковки'],
          correct: 'C'
        },
        {
          id: 19,
          text: "Вы видите в системе отрицательные остатки по еде: 'Второе' -1, 'Суп' -2, 'Сэндвич' -3. Что это означает?",
          options: ['Технический долг - продали больше, чем оприходовали', 'Ошибка системы', 'Воровство', 'Нужно срочно заказать товар'],
          correct: 'A'
        },
        {
          id: 20,
          text: 'При инвентаризации 7 кофеен в 4 точках одинаковая недостача овсяного молока ~0,05 кг. Что делать?',
          options: ['Списать недостачу во всех точках', 'Сообщить руководителю о системной проблеме', 'Ничего не делать', 'Обвинить бариста'],
          correct: 'B'
        }
      ]
    },
    {
      title: 'БЛОК 4: Приоритизация и анализ',
      questions: [
        {
          id: 21,
          text: 'У вас 5 расхождений. Какое проверить первым? A) +5 кг молока B) -0,05 кг матча C) +20 стаканов 250мл D) -0,2 кг кофе',
          options: ['A - молоко (самое большое по весу)', 'B - матча (самое дорогое)', 'D - кофе (значительная недостача дорогого товара)', 'C - стаканы (больше всего штук)'],
          correct: 'C'
        },
        {
          id: 22,
          text: 'На инвентаризацию всех точек у вас 4 часа. Какую точку проверить подробнее всего?',
          options: ['Точку с самым большим количеством товара', 'Точку, где в прошлый раз были большие расхождения', 'Самую новую точку', 'Все точки одинаково'],
          correct: 'B'
        },
        {
          id: 23,
          text: 'В одной точке 15 расхождений по 10-50 руб, в другой - 2 расхождения по 400 руб. Куда уделить больше времени?',
          options: ['Первой точке (больше расхождений)', 'Второй точке (крупные суммы)', 'Одинаково обеим', 'Зависит от типа товаров'],
          correct: 'B'
        },
        {
          id: 24,
          text: 'Данные по 7 точкам показывают излишек молока везде от +3 до +8 кг. О чем это говорит?',
          options: ['Случайность', 'Системная ошибка учета - возможно забыли списать', 'Бариста воруют молоко', 'Поставщик привозит больше'],
          correct: 'B'
        },
        {
          id: 25,
          text: 'У вас список из 50 позиций для пересчета. С чего начать?',
          options: ['С позиций по алфавиту', 'С самых дорогих товаров и товаров с большими расхождениями', 'С товаров, которые быстрее посчитать', 'С тех, что на виду'],
          correct: 'B'
        }
      ]
    },
    {
      title: 'БЛОК 5: Внимательность и поиск ошибок',
      questions: [
        {
          id: 26,
          text: 'В таблице: Кофе остаток 15,3 кг, цена 1467 р/кг, сумма 22445,1 руб. Верна ли сумма?',
          options: ['Да, всё верно', 'Нет, должно быть 22345,10 руб', 'Нет, должно быть 22445,10 руб', 'Нет, должно быть 22545,10 руб'],
          correct: 'A'
        },
        {
          id: 27,
          text: 'Вы заметили: безлактозное молоко факт 45 кг, система 12 кг. Это реалистично?',
          options: ['Да, нормально', 'Нет, 45 кг слишком много - ошибка при подсчёте или вводе', 'Да, для активной точки возможно', 'Нет, 12 кг в системе слишком мало'],
          correct: 'B'
        },
        {
          id: 28,
          text: "В отчёте: 'Овсяное молоко факт 0,000 кг, система 0,001 кг'. Что странного в этих данных?",
          options: ['Ничего странного', '0,001 кг в системе - технический остаток, нужно проверить не забыли ли списать', 'Товар должен быть в наличии', 'Неправильно посчитали факт'],
          correct: 'B'
        },
        {
          id: 29,
          text: 'Данные: стаканы 400 мл остаток 150 шт, стаканы 350 мл остаток 5 шт. Что может быть не так?',
          options: ['Всё нормально', 'Возможно перепутали стаканы при подсчёте - нужно проверить', 'Нужно срочно заказать 350 мл', 'Слишком много 400 мл'],
          correct: 'B'
        },
        {
          id: 30,
          text: 'Посмотрите: матча остаток 0,141 кг, сумма 688,08 руб. Если цена 4880 руб/кг, всё ли верно?',
          options: ['Да, всё верно', 'Нет, должно быть 687,08 руб', 'Нет, должно быть 689,08 руб', 'Нет, неправильная цена матча'],
          correct: 'A'
        }
      ]
    },
    {
      title: 'БЛОК 6: Ситуационные вопросы',
      questions: [
        {
          id: 31,
          text: 'Обнаружили недостачу вторых блюд на 800 руб (около 5 штук). Что делать в первую очередь?',
          options: ['Сразу списать и сообщить руководителю', 'Пересчитать товар и проверить: не забыл ли бариста оплатить съеденное', 'Обвинить бариста в воровстве', 'Игнорировать, это допустимая погрешность'],
          correct: 'B'
        },
        {
          id: 32,
          text: 'Бариста говорит, что точно помнит - товар был, но вы его не нашли. Ваши действия?',
          options: ['Не верить, зафиксировать недостачу', 'Вместе поискать товар в других местах, проверить возможный пересорт', 'Сразу записать как кража', 'Поверить на слово и не вносить расхождение'],
          correct: 'B'
        },
        {
          id: 33,
          text: 'При инвентаризации постоянно мешают клиенты. Что делать?',
          options: ['Закрыть кофейню на время инвентаризации', 'Считать между клиентами, делать пометки о продажах во время подсчёта', 'Попросить бариста не обслуживать клиентов', 'Перенести инвентаризацию на ночь'],
          correct: 'B'
        },
        {
          id: 34,
          text: 'После пересчёта недостача 500 руб, но в кассе обнаружили лишние 500 руб наличными. Что делать?',
          options: ['Просто списать недостачу', 'Оплатить недостачу из кассы, так как есть лишние деньги', 'Взять деньги себе', 'Ничего не делать'],
          correct: 'B'
        },
        {
          id: 35,
          text: 'Финальный вопрос: Какое самое важное качество инвентаризатора?',
          options: ['Быстрота', 'Внимательность к деталям и точность', 'Умение общаться', 'Хорошая память'],
          correct: 'B'
        }
      ]
    }
  ];

  useEffect(() => {
    if (stage === 'test') {
      setBlockStartTime(Date.now());
    }
  }, [currentBlock, stage]);

  const handleAnswer = (questionId, answer) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  const handleNextBlock = () => {
    const timeSpent = Math.round((Date.now() - blockStartTime) / 1000);
    setBlockTimes({ ...blockTimes, [`block${currentBlock + 1}`]: timeSpent });

    if (currentBlock < blocks.length - 1) {
      setCurrentBlock(currentBlock + 1);
    } else {
      calculateResults();
    }
  };

  const calculateResults = () => {
    let totalCorrect = 0;
    const blockResults = blocks.map((block, idx) => {
      let blockCorrect = 0;
      block.questions.forEach(q => {
        const userAnswer = answers[q.id];
        if (userAnswer === q.correct) {
          totalCorrect++;
          blockCorrect++;
        }
      });
      return {
        blockNum: idx + 1,
        blockName: block.title,
        correct: blockCorrect,
        total: block.questions.length,
        percentage: Math.round((blockCorrect / block.questions.length) * 100)
      };
    });

    const totalTime = Object.values(blockTimes).reduce((sum, t) => sum + t, 0);

    const result = {
      name,
      surname,
      totalCorrect,
      totalQuestions: 35,
      percentage: Math.round((totalCorrect / 35) * 100),
      blockResults,
      blockTimes,
      totalTime,
      grade: totalCorrect >= 33 ? 'Отлично' : totalCorrect >= 30 ? 'Хорошо' : totalCorrect >= 28 ? 'Удовлетворительно' : 'Неудовлетворительно',
      passed: totalCorrect >= 28
    };

    setResults(result);
    sendToGoogleSheets(result);
    setStage('results');
  };

  const sendToGoogleSheets = async (result) => {
    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: result.name,
          surname: result.surname,
          totalScore: `${result.totalCorrect}/35`,
          percentage: result.percentage,
          grade: result.grade,
          block1: `${result.blockResults[0].correct}/${result.blockResults[0].total}`,
          block2: `${result.blockResults[1].correct}/${result.blockResults[1].total}`,
          block3: `${result.blockResults[2].correct}/${result.blockResults[2].total}`,
          block4: `${result.blockResults[3].correct}/${result.blockResults[3].total}`,
          block5: `${result.blockResults[4].correct}/${result.blockResults[4].total}`,
          block6: `${result.blockResults[5].correct}/${result.blockResults[5].total}`,
          time1: result.blockTimes.block1 || 0,
          time2: result.blockTimes.block2 || 0,
          time3: result.blockTimes.block3 || 0,
          time4: result.blockTimes.block4 || 0,
          time5: result.blockTimes.block5 || 0,
          time6: result.blockTimes.block6 || 0,
          totalTime: result.totalTime,
          timestamp: new Date().toLocaleString('ru-RU')
        })
      });
    } catch (error) {
      console.error('Ошибка отправки данных:', error);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentBlockData = blocks[currentBlock];
  const allBlockQuestionsAnswered = currentBlockData?.questions.every(q => answers[q.id]);

  if (stage === 'welcome') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 p-8">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-amber-900 mb-2">ТЕСТ НА ДОЛЖНОСТЬ</h1>
            <h2 className="text-3xl font-bold text-orange-700">ИНВЕНТАРИЗАТОРА</h2>
            <p className="text-xl text-gray-600 mt-4">Кофейня PENKA</p>
          </div>

          <div className="bg-amber-50 border-l-4 border-amber-500 p-6 mb-6">
            <h3 className="text-lg font-bold text-amber-900 mb-3">📋 Инструкция</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• <strong>Время выполнения:</strong> 60 минут (время каждого блока фиксируется)</li>
              <li>• <strong>Количество вопросов:</strong> 35 (разделены на 6 блоков)</li>
              <li>• <strong>Минимальный проходной балл:</strong> 28 из 35 (80%)</li>
              <li>• <strong>Разрешено использовать:</strong> таблицу цен, калькулятор, бумагу и ручку</li>
            </ul>
          </div>

          <div className="bg-orange-50 border-l-4 border-orange-500 p-6 mb-8">
            <h3 className="text-lg font-bold text-orange-900 mb-3">⚠️ Важно!</h3>
            <p className="text-gray-700">
              Выполняйте тест от начала и до конца, не отвлекаясь. Время выполнения каждого блока 
              будет зафиксировано. После начала теста вы не сможете вернуться к предыдущим блокам.
            </p>
          </div>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Имя"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-amber-500 focus:outline-none text-lg"
            />
            <input
              type="text"
              placeholder="Фамилия"
              value={surname}
              onChange={(e) => setSurname(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-amber-500 focus:outline-none text-lg"
            />
            <button
              onClick={() => name && surname && setStage('test')}
              disabled={!name || !surname}
              className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white py-4 px-6 rounded-lg text-lg font-bold hover:from-amber-700 hover:to-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
            >
              Начать тест
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'test') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 p-4">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-6 md:p-8">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <span className="text-sm text-gray-600">{name} {surname}</span>
              </div>
              <div className="text-sm text-gray-600">
                Блок {currentBlock + 1} из {blocks.length}
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-amber-500 to-orange-500 h-3 rounded-full transition-all"
                style={{ width: `${((currentBlock + 1) / blocks.length) * 100}%` }}
              />
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-amber-900 mb-6">
            {currentBlockData.title}
          </h2>

          <div className="space-y-8">
            {currentBlockData.questions.map((question, idx) => (
              <div key={question.id} className="border-2 border-gray-200 rounded-lg p-6 hover:border-amber-300 transition-colors">
                <p className="text-lg font-semibold text-gray-800 mb-4">
                  {question.id}. {question.text}
                </p>
                <div className="space-y-3">
                  {question.options.map((option, optIdx) => {
                    const letter = String.fromCharCode(65 + optIdx);
                    const isSelected = answers[question.id] === letter;
                    return (
                      <label
                        key={optIdx}
                        className={`flex items-start p-4 rounded-lg border-2 cursor-pointer transition-all ${
                          isSelected
                            ? 'border-amber-500 bg-amber-50'
                            : 'border-gray-200 hover:border-amber-300 hover:bg-amber-25'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`q${question.id}`}
                          checked={isSelected}
                          onChange={() => handleAnswer(question.id, letter)}
                          className="mt-1 mr-3"
                        />
                        <span className="flex-1">
                          <span className="font-bold text-amber-700">{letter})</span> {option}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={handleNextBlock}
            disabled={!allBlockQuestionsAnswered}
            className="mt-8 w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white py-4 px-6 rounded-lg text-lg font-bold hover:from-amber-700 hover:to-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
          >
            {currentBlock < blocks.length - 1 ? 'Следующий блок' : 'Завершить тест'}
          </button>
        </div>
      </div>
    );
  }

  if (stage === 'results' && results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 p-8">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-amber-900 mb-2">Результаты теста</h1>
            <p className="text-xl text-gray-600">{results.name} {results.surname}</p>
          </div>

          <div className={`text-center p-8 rounded-xl mb-8 ${
            results.passed 
              ? 'bg-green-50 border-4 border-green-500' 
              : 'bg-red-50 border-4 border-red-500'
          }`}>
            <div className="text-6xl font-bold mb-2" style={{ color: results.passed ? '#16a34a' : '#dc2626' }}>
              {results.totalCorrect} / 35
            </div>
            <div className="text-3xl font-bold mb-4" style={{ color: results.passed ? '#16a34a' : '#dc2626' }}>
              {results.percentage}%
            </div>
            <div className="text-2xl font-bold" style={{ color: results.passed ? '#16a34a' : '#dc2626' }}>
              {results.grade}
            </div>
            <div className="mt-4 text-lg">
              {results.passed ? '✅ Тест пройден!' : '❌ Тест не пройден'}
            </div>
            <div className="mt-2 text-gray-600">
              Общее время: {formatTime(results.totalTime)}
            </div>
          </div>

          <h2 className="text-2xl font-bold text-amber-900 mb-4">Результаты по блокам:</h2>
          <div className="space-y-4 mb-8">
            {results.blockResults.map((block, idx) => (
              <div key={idx} className="border-2 border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-gray-800">{block.blockName}</span>
                  <span className="text-lg font-bold text-amber-700">
                    {block.correct} / {block.total} ({block.percentage}%)
                  </span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Время: {formatTime(results.blockTimes[`block${idx + 1}`] || 0)}</span>
                  <span className={block.percentage >= 80 ? 'text-green-600' : 'text-red-600'}>
                    {block.percentage >= 80 ? '✓ Хорошо' : '✗ Требует внимания'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6">
            <p className="text-gray-700">
              <strong>📊 Результаты автоматически сохранены.</strong>
              <br />
              Ваш руководитель получит полный отчёт о прохождении теста.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default TestInvApp;
