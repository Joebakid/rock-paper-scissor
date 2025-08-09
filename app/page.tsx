"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FingerprintIcon as Fist, FileText, Scissors, RefreshCw, Play, Computer, Users } from "lucide-react"

// Define the possible choices and their corresponding icons
const choices = [
  { name: "rock", icon: Fist },
  { name: "paper", icon: FileText },
  { name: "scissors", icon: Scissors },
]

export default function Component() {
  const [gameMode, setGameMode] = useState("mode-select") // "mode-select", "rounds-select", "playing"
  const [opponentType, setOpponentType] = useState("") // "computer" or "player"
  const [roundsToWin, setRoundsToWin] = useState(0) // Number of wins needed to win the game

  // Common game states
  const [player1Choice, setPlayer1Choice] = useState("")
  const [player2Choice, setPlayer2Choice] = useState("") // Used for P2 in vs-player, or Computer in vs-computer
  const [player1Score, setPlayer1Score] = useState(0)
  const [player2Score, setPlayer2Score] = useState(0) // Used for P2 score or Computer score
  const [roundResult, setRoundResult] = useState("")
  const [showChoices, setShowChoices] = useState(false) // To hide choices until both players pick (or computer picks)
  const [gameOver, setGameOver] = useState(false)
  const [gameWinner, setGameWinner] = useState("")

  // States specific to vs-player mode
  const [currentTurn, setCurrentTurn] = useState(1) // 1 for Player 1, 2 for Player 2

  useEffect(() => {
    if (gameMode === "playing" && roundsToWin > 0 && !gameOver) {
      if (player1Score >= roundsToWin) {
        setGameWinner("Player 1")
        setGameOver(true)
      } else if (player2Score >= roundsToWin) {
        setGameWinner(opponentType === "computer" ? "Computer" : "Player 2")
        setGameOver(true)
      }
    }
  }, [player1Score, player2Score, roundsToWin, gameMode, opponentType, gameOver])

  const determineWinner = (p1, p2) => {
    if (p1 === p2) {
      return "It's a tie!"
    } else if (
      (p1 === "rock" && p2 === "scissors") ||
      (p1 === "scissors" && p2 === "paper") ||
      (p1 === "paper" && p2 === "rock")
    ) {
      setPlayer1Score((prev) => prev + 1)
      return "Player 1 wins!"
    } else {
      setPlayer2Score((prev) => prev + 1)
      return opponentType === "computer" ? "Computer wins!" : "Player 2 wins!"
    }
  }

  const handlePlayerChoice = (choice) => {
    if (gameOver || gameMode !== "playing") return // Only allow choices when game is actively playing

    if (opponentType === "computer") {
      setPlayer1Choice(choice)
      const randomIndex = Math.floor(Math.random() * choices.length)
      const compChoice = choices[randomIndex].name
      setPlayer2Choice(compChoice) // Using player2Choice for computer's choice
      setShowChoices(true)
      setRoundResult(determineWinner(choice, compChoice))
    } else if (opponentType === "player") {
      if (currentTurn === 1) {
        setPlayer1Choice(choice)
        setCurrentTurn(2) // Switch to Player 2's turn
      } else {
        setPlayer2Choice(choice)
        setShowChoices(true)
        setRoundResult(determineWinner(player1Choice, choice))
      }
    }
  }

  const startNewRound = () => {
    setPlayer1Choice("")
    setPlayer2Choice("")
    setRoundResult("")
    setShowChoices(false)
    if (opponentType === "player") {
      setCurrentTurn(1) // Always start new round with Player 1 in vs-player
    }
  }

  const resetGame = () => {
    setPlayer1Choice("")
    setPlayer2Choice("")
    setRoundResult("")
    setPlayer1Score(0)
    setPlayer2Score(0)
    setShowChoices(false)
    setCurrentTurn(1)
    setGameOver(false)
    setGameWinner("")
    setRoundsToWin(0)
    setOpponentType("")
    setGameMode("mode-select") // Go back to initial mode selection
  }

  const Player1Icon = choices.find((c) => c.name === player1Choice)?.icon
  const Player2Icon = choices.find((c) => c.name === player2Choice)?.icon // Used for Computer or Player 2

  const renderGameContent = () => {
    if (gameMode === "mode-select") {
      return (
        <div className="flex flex-col items-center gap-4  ">
          <p className="text-xl font-semibold text-gray-700">Choose Game Mode:</p>
          <Button
            onClick={() => {
              setOpponentType("computer")
              setGameMode("rounds-select")
            }}
            size="lg"
            className="w-full flex items-center gap-2"
          >
            <Computer className="h-5 w-5" />
            Player vs. Computer
          </Button>
          <Button
            onClick={() => {
              setOpponentType("player")
              setGameMode("rounds-select")
            }}
            size="lg"
            className="w-full flex items-center gap-2"
          >
            <Users className="h-5 w-5" />
            Player vs. Player
          </Button>
        </div>
      )
    } else if (gameMode === "rounds-select") {
      return (
        <div className="flex flex-col items-center gap-4">
          <p className="text-xl font-semibold text-gray-700">First to how many wins?</p>
          <Button
            onClick={() => {
              setRoundsToWin(2)
              setGameMode("playing")
            }}
            size="lg"
            className="w-full"
          >
            Best of 3 (First to 2 wins)
          </Button>
          <Button
            onClick={() => {
              setRoundsToWin(3)
              setGameMode("playing")
            }}
            size="lg"
            className="w-full"
          >
            Best of 5 (First to 3 wins)
          </Button>
          <Button
            onClick={() => {
              setRoundsToWin(5)
              setGameMode("playing")
            }}
            size="lg"
            className="w-full"
          >
            Best of 9 (First to 5 wins)
          </Button>
          <Button onClick={resetGame} variant="secondary" className="flex items-center gap-2 w-full">
            <RefreshCw className="h-5 w-5" />
            Back to Mode Selection
          </Button>
        </div>
      )
    } else if (gameMode === "playing") {
      return (
        <div className="space-y-6">
          <div className="flex justify-around text-center text-lg font-semibold text-gray-700">
            <div>
              <p>Player 1 Score</p>
              <p className="text-4xl font-extrabold text-blue-600">{player1Score}</p>
            </div>
            <div>
              <p>{opponentType === "computer" ? "Computer Score" : "Player 2 Score"}</p>
              <p className="text-4xl font-extrabold text-red-600">{player2Score}</p>
            </div>
          </div>

          {gameOver ? (
            <div className="text-center space-y-4">
              <p className="text-4xl font-extrabold text-purple-700 animate-pulse">{gameWinner} Wins the Game!</p>
              <Button onClick={resetGame} size="lg" className="flex items-center gap-2">
                <RefreshCw className="h-5 w-5" />
                Play Again
              </Button>
            </div>
          ) : (
            <>
              {!showChoices ? (
                <div className="text-center space-y-4">
                  <p className="text-2xl font-bold text-gray-800">
                    {opponentType === "computer" ? "Make Your Choice" : `Player ${currentTurn}'s Turn`}
                  </p>
                  <div className="flex justify-center gap-4">
                    {choices.map((choice) => (
                      <Button
                        key={choice.name}
                        variant="outline"
                        size="lg"
                        className="flex flex-col items-center justify-center p-4 h-28 w-28 text-gray-700 hover:bg-gray-100 transition-colors duration-200 bg-transparent"
                        onClick={() => handlePlayerChoice(choice.name)}
                      >
                        <choice.icon className="h-12 w-12 mb-2 text-gray-600" />
                        <span className="capitalize font-medium">{choice.name}</span>
                      </Button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <div className="flex justify-around items-center text-gray-800">
                    <div className="flex flex-col items-center">
                      <p className="text-lg font-medium">Player 1 Chose:</p>
                      {Player1Icon && <Player1Icon className="h-20 w-20 text-blue-500 animate-bounce" />}
                      <p className="text-xl font-bold capitalize">{player1Choice}</p>
                    </div>
                    <span className="text-4xl font-extrabold text-gray-400">VS</span>
                    <div className="flex flex-col items-center">
                      <p className="text-lg font-medium">
                        {opponentType === "computer" ? "Computer Chose:" : "Player 2 Chose:"}
                      </p>
                      {Player2Icon && <Player2Icon className="h-20 w-20 text-red-500 animate-bounce" />}
                      <p className="text-xl font-bold capitalize">{player2Choice}</p>
                    </div>
                  </div>
                  <p className="text-3xl font-extrabold mt-4">
                    {roundResult.includes("wins!") && <span className="text-green-600">{roundResult}</span>}
                    {roundResult.includes("lose!") && <span className="text-red-600">{roundResult}</span>}
                    {roundResult === "It's a tie!" && <span className="text-yellow-600">{roundResult}</span>}
                  </p>
                </div>
              )}

              <div className="flex justify-center gap-4 pt-4">
                {showChoices && !gameOver && (
                  <Button onClick={startNewRound} className="flex items-center gap-2">
                    <Play className="h-5 w-5" />
                    Next Round
                  </Button>
                )}
                <Button onClick={resetGame} variant="secondary" className="flex items-center gap-2">
                  <RefreshCw className="h-5 w-5" />
                  Change Mode / Reset
                </Button>
              </div>
            </>
          )}
        </div>
      )
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br bg-green-700  p-4">
      <Card className="w-full max-w-md shadow-lg rounded-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-white">Rock Paper Scissors</CardTitle>
        </CardHeader>
        <CardContent>{renderGameContent()}</CardContent>
      </Card>
    </div>
  )
}
