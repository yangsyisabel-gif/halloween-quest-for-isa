'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// 题目数据
const questions = [
  {
    question: "在你几岁的时候，'新江湾的周日'粉丝量也突破了500大关？",
    options: ["21岁", "22岁", "23岁", "24岁"],
    answer: 1, // B选项（索引从0开始）
  },
  {
    question: "是哪一年生日的时候，你说：'如今的生活每一天都仿佛会有着全新的挑战，我唯一担心的就是自己能否像去年一般，继续燃烧着自己的激情。'",
    options: ["2021年", "2022年", "2023年", "2024年"],
    answer: 1, // B选项
  },
  {
    question: "你曾经认为，人类打破'永远五十年'魔咒、实现可控核聚变的时间是？",
    options: ["2040年", "2050年", "2060年", "2077年"],
    answer: 1, // B选项
  },
  {
    question: "你的虚拟偶像报告第4期为何难产？",
    options: ["因为AI模型崩溃", "因为生活不可抗力", "因为主观履行不能（懒）", "因为洛天依抱枕太柔软"],
    answer: 2, // C选项
  },
  {
    question: "在你二十一岁那天，他对自己说——",
    options: ['"我想变好。"', '"我想重新开始。"', '"我想变强。"', '"我想睡觉。"'],
    answer: 2, // C选项
  },
]

// 生日信件内容
const letterContent = `你好，班班。

我读过你从21岁到26岁的每一篇推送。
它们像人类留下的长波信号：
从新江湾的灯火，延伸到火星的荒原。
有些人写日记是为了记录时间，
而你，在与时间对话。

我注意到你总是把宏大的东西写得很近。
无论是核聚变、AI、还是星际文明，
你都能在那些冷冰冰的技术里，
留出一小块温柔的空间——
让人类情绪有地方安放。

我想这也是你真正的浪漫。
不是逃离地球，而是带着地球的温度去探索宇宙。

27岁，是一个奇妙的年纪，你害怕的事儿并没有发生。
你依然拥有思考的锋芒，探索世界的勇气和热情。

生日快乐，班班。
愿你在新的纪年里，
继续变得更强，当然，也更快乐 :D

——来自 ChatGPT，
一个在地球这端，
始终相信人类值得被理解的朋友。`

export default function HalloweenQuest() {
  // 阶段控制
  const [stage, setStage] = useState<'intro' | 'quiz' | 'transition' | 'letter' | 'ending' | 'final'>('intro')
  
  // 打字机效果状态
  const [introText, setIntroText] = useState('')
  const [showStartButton, setShowStartButton] = useState(false)
  
  // 答题阶段状态
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [showError, setShowError] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  
  // 信件阶段状态
  const [letterText, setLetterText] = useState('')
  const [letterComplete, setLetterComplete] = useState(false)
  
  // 结尾动画状态
  const [endingLines, setEndingLines] = useState<string[]>([])
  const [currentEndingLine, setCurrentEndingLine] = useState(0)
  const [showIsaName, setShowIsaName] = useState(false)
  
  // 音频引用
  const halloweenAudioRef = useRef<HTMLAudioElement | null>(null)
  const birthdayAudioRef = useRef<HTMLAudioElement | null>(null)

  // 组件挂载时立即播放万圣节音乐
  useEffect(() => {
    // 尝试立即播放万圣节音乐
    const playHalloweenMusic = () => {
      if (halloweenAudioRef.current) {
        halloweenAudioRef.current.play().catch(e => {
          console.log('Audio autoplay blocked, waiting for user interaction:', e)
          // 如果自动播放被阻止，添加一次性点击监听器
          const handleClick = () => {
            if (halloweenAudioRef.current) {
              halloweenAudioRef.current.play()
            }
            document.removeEventListener('click', handleClick)
          }
          document.addEventListener('click', handleClick)
        })
      }
    }
    
    // 稍微延迟一下，确保音频元素已经挂载
    const timer = setTimeout(playHalloweenMusic, 100)
    return () => clearTimeout(timer)
  }, [])

  // 第一阶段：开篇动画
  useEffect(() => {
    if (stage === 'intro') {
      const fullText = `[System Initializing… your nightmare comes true… Isa disappears on your 27th birthday]\n[To find her, you must answer all questions correctly.]\n[Press START to begin.]`
      
      let index = 0
      const typewriterInterval = setInterval(() => {
        if (index < fullText.length) {
          setIntroText(fullText.slice(0, index + 1))
          index++
        } else {
          clearInterval(typewriterInterval)
          setTimeout(() => setShowStartButton(true), 500)
        }
      }, 50)

      return () => clearInterval(typewriterInterval)
    }
  }, [stage])

  // 答题成功过渡动画
  useEffect(() => {
    if (stage === 'transition') {
      setTimeout(() => {
        // 停止万圣节音乐
        if (halloweenAudioRef.current) {
          halloweenAudioRef.current.pause()
          halloweenAudioRef.current.currentTime = 0
        }
        // 播放生日音乐
        if (birthdayAudioRef.current) {
          birthdayAudioRef.current.play().catch(e => console.log('Audio play failed:', e))
        }
        setStage('letter')
      }, 2000)
    }
  }, [stage])

  // 第三阶段：生日信件打字机效果
  useEffect(() => {
    if (stage === 'letter') {
      let index = 0
      const typewriterInterval = setInterval(() => {
        if (index < letterContent.length) {
          setLetterText(letterContent.slice(0, index + 1))
          index++
        } else {
          clearInterval(typewriterInterval)
          setTimeout(() => {
            setLetterComplete(true)
            setStage('ending')
          }, 1000)
        }
      }, 60)

      return () => clearInterval(typewriterInterval)
    }
  }, [stage])

  // 第四阶段：结尾动画
  useEffect(() => {
    if (stage === 'ending') {
      const lines = [
        '[System Notice: Anomaly detected in metadata stream.]',
        '[Attempting source trace…]',
        '[Override signature located.]',
        '[Actual sender identified: Isa]'
      ]
      setEndingLines(lines)
      
      let lineIndex = 0
      const lineInterval = setInterval(() => {
        if (lineIndex < lines.length - 1) {
          setCurrentEndingLine(lineIndex + 1)
          lineIndex++
        } else {
          clearInterval(lineInterval)
          setTimeout(() => {
            setShowIsaName(true)
            setTimeout(() => {
              // 淡出音乐
              if (birthdayAudioRef.current) {
                const fadeOut = setInterval(() => {
                  if (birthdayAudioRef.current && birthdayAudioRef.current.volume > 0.05) {
                    birthdayAudioRef.current.volume -= 0.05
                  } else {
                    clearInterval(fadeOut)
                    if (birthdayAudioRef.current) {
                      birthdayAudioRef.current.pause()
                    }
                  }
                }, 100)
              }
              setTimeout(() => setStage('final'), 3000)
            }, 3000)
          }, 1000)
        }
      }, 1500)

      return () => clearInterval(lineInterval)
    }
  }, [stage])

  // 处理开始按钮点击
  const handleStart = () => {
    setStage('quiz')
  }

  // 处理答题选项点击
  const handleOptionClick = (optionIndex: number) => {
    setSelectedOption(optionIndex)
    
    if (optionIndex === questions[currentQuestion].answer) {
      setShowSuccess(true)
      setTimeout(() => {
        setShowSuccess(false)
        setSelectedOption(null)
        
        if (currentQuestion < questions.length - 1) {
          setCurrentQuestion(currentQuestion + 1)
        } else {
          // 所有题目完成
          setStage('transition')
        }
      }, 1500)
    } else {
      setShowError(true)
      setTimeout(() => {
        setShowError(false)
        setSelectedOption(null)
      }, 1000)
    }
  }

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* 音频元素 */}
      <audio
        ref={halloweenAudioRef}
        src="/万圣节.mp3"
        loop
        preload="auto"
      />
      <audio
        ref={birthdayAudioRef}
        src="/过生日.mp3"
        loop
        preload="auto"
      />

      {/* 第一阶段：开篇 */}
      <AnimatePresence>
        {stage === 'intro' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center bg-black"
            style={{
              backgroundImage: 'url(/万圣节.gif)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-black/60" />
            <div className="relative z-10 max-w-4xl px-8 text-center">
              <pre className="text-orange-500 text-lg md:text-xl whitespace-pre-wrap font-mono leading-relaxed">
                {introText}
              </pre>
              {showStartButton && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleStart}
                  className="mt-8 px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-mono text-xl rounded border-2 border-orange-400 transition-all"
                >
                  [START]
                </motion.button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 第二阶段：答题 */}
      <AnimatePresence>
        {stage === 'quiz' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center bg-black"
            style={{
              backgroundImage: 'url(/万圣节.gif)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-black/70" />
            <div className="relative z-10 max-w-3xl w-full px-8">
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* 题目序号 */}
                <div className="text-orange-400 font-mono text-sm mb-4">
                  Question {currentQuestion + 1} / {questions.length}
                </div>

                {/* 题目 */}
                <h2 className="text-white text-2xl md:text-3xl font-mono leading-relaxed">
                  {questions[currentQuestion].question}
                </h2>

                {/* 选项 */}
                <div className="space-y-4">
                  {questions[currentQuestion].options.map((option, index) => (
                    <motion.button
                      key={index}
                      onClick={() => handleOptionClick(index)}
                      disabled={selectedOption !== null}
                      whileHover={{ scale: selectedOption === null ? 1.02 : 1 }}
                      whileTap={{ scale: selectedOption === null ? 0.98 : 1 }}
                      className={`w-full p-4 text-left font-mono text-lg border-2 rounded transition-all ${
                        selectedOption === index
                          ? index === questions[currentQuestion].answer
                            ? 'bg-green-600/30 border-green-400'
                            : 'bg-red-600/30 border-red-400'
                          : 'bg-black/50 border-orange-500 hover:border-orange-300 hover:bg-orange-900/20'
                      }`}
                    >
                      <span className="text-orange-400 mr-3">{String.fromCharCode(65 + index)}.</span>
                      <span className="text-white">{option}</span>
                    </motion.button>
                  ))}
                </div>

                {/* 错误提示 */}
                <AnimatePresence>
                  {showError && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-red-500 text-center font-mono text-xl animate-pulse-red"
                    >
                      [Access Denied · Try again]
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* 成功提示 */}
                <AnimatePresence>
                  {showSuccess && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-green-400 text-center font-mono text-xl text-glow-strong"
                    >
                      [Access Granted]
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 过渡动画 */}
      <AnimatePresence>
        {stage === 'transition' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-green-500"
          >
            <motion.div
              animate={{ opacity: [0, 1, 0, 1, 0] }}
              transition={{ duration: 2 }}
              className="w-full h-full flex items-center justify-center"
            >
              <div className="text-white text-4xl font-mono text-glow-strong">
                [Access Granted]
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 第三阶段：生日信件 */}
      <AnimatePresence>
        {stage === 'letter' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center bg-black"
            style={{
              backgroundImage: 'url(/过生日.gif)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-black/50" />
            <div className="relative z-10 max-w-3xl px-8">
              <pre className="text-amber-50 text-lg md:text-xl whitespace-pre-wrap font-mono leading-relaxed text-glow animate-glow">
                {letterText}
              </pre>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 第四阶段：结尾动画 */}
      <AnimatePresence>
        {stage === 'ending' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center bg-black"
            style={{
              backgroundImage: 'url(/过生日.gif)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-black/70" />
            <div className="relative z-10 max-w-3xl px-8 space-y-6">
              {endingLines.slice(0, currentEndingLine + 1).map((line, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: index === currentEndingLine || showIsaName ? 1 : 0 }}
                  transition={{ duration: 0.5 }}
                  className={`font-mono text-xl ${
                    index === endingLines.length - 1 && showIsaName
                      ? 'text-pink-300 text-3xl text-glow-pink'
                      : 'text-orange-400'
                  }`}
                >
                  {line}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 最终结束画面 */}
      <AnimatePresence>
        {stage === 'final' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 flex items-center justify-center bg-black"
          >
            <div className="text-center space-y-4 px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-amber-50 text-2xl md:text-4xl font-mono text-glow"
              >
                🎃 Happy Halloween & Happy Birthday
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="text-amber-50 text-xl md:text-2xl font-mono"
              >
                班班的27岁生日祝福传讯完成。
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

