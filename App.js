import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

// 1. Componente per la singola cella (Quadrato)
function Square({ value, onSquareClick }) {
  return (
    <TouchableOpacity style={styles.square} onPress={onSquareClick}>
      <Text style={[
        styles.squareText, 
        value === 'X' ? styles.xText : styles.oText // Colori diversi per X e O
      ]}>
        {value}
      </Text>
    </TouchableOpacity>
  );
}

// 2. Componente Principale (App) che funge anche da Board
export default function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  // Gestione del tocco su una cella
  function handleClick(i) {
    // Se la cella è già piena o c'è un vincitore, ignora il tocco
    if (squares[i] || calculateWinner(squares)) {
      return;
    }

    const nextSquares = [...squares]; // Creiamo una copia dell'array
    nextSquares[i] = xIsNext ? 'X' : 'O';
    
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  // Resetta la partita
  function handleReset() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  // Calcolo dello stato del gioco
  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = `Vincitore: ${winner} 🎉`;
  } else if (squares.every((square) => square !== null)) {
    status = "Pareggio! 🤝";
  } else {
    status = `Turno di: ${xIsNext ? 'X' : 'O'}`;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tris Mobile</Text>
      
      <Text style={styles.status}>{status}</Text>

      {/* Griglia di gioco */}
      <View style={styles.board}>
        <View style={styles.row}>
          <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
          <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
          <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
        </View>
        <View style={styles.row}>
          <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
          <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
          <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
        </View>
        <View style={styles.row}>
          <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
          <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
          <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
        </View>
      </View>

      {/* Bottone per ricominciare */}
      <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
        <Text style={styles.resetButtonText}>Ricomincia Partita</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}

// 3. Funzione di supporto per decretare il vincitore
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Righe
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Colonne
    [0, 4, 8], [2, 4, 6]             // Diagonali
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

// 4. Fogli di stile integrati (Stile Mobile)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  status: {
    fontSize: 20,
    fontWeight: '600',
    color: '#666',
    marginBottom: 30,
  },
  board: {
    backgroundColor: '#343a40', // Colore della griglia (i bordi tra le celle)
    padding: 5,
    borderRadius: 10,
  },
  row: {
    flexDirection: 'row',
  },
  square: {
    width: 90,
    height: 90,
    backgroundColor: '#fff',
    margin: 5, // Crea lo spazio visivo tra i bottoni (fa da bordo)
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  squareText: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  xText: {
    color: '#e63946', // Rosso per la X
  },
  oText: {
    color: '#457b9d', // Blu per la O
  },
  resetButton: {
    marginTop: 40,
    backgroundColor: '#007bff',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    elevation: 3, // Ombra su Android
    shadowColor: '#000', // Ombre su iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  resetButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
