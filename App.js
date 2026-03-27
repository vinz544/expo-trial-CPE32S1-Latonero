import { StyleSheet, Text, View, Button, TextInput } from 'react-native';
import { useState } from 'react';


export default function App() {
  const [enteredGoalText, setEnteredGoalText] = useState('');
  const [courseGoals, setCourseGoals] = useState([]);
  const clear = () => {
    setEnteredGoalText('');
  }

  function goalInputHandler(enteredText) {
    setEnteredGoalText(enteredText);
  };

  function addGoalHandler() {
    setCourseGoals((currentCourseGoals)=>[...currentCourseGoals, enteredGoalText]);
    clear();
  };

  return (
    <View style={styles.appContainer}>
      <View style={styles.topContainer}>
        <Text style={styles.toptext}>COURSE GOALS APPLICATION</Text>
        <Text style={styles.afterTop}>Set your goals here! your wish would manifest someday</Text>
      </View>
      <View style={styles.inputContainer}>
        <TextInput 
          style={styles.textInput} 
          placeholder='Your Course Goal' 
          onChangeText={goalInputHandler}
          value={enteredGoalText}>
        </TextInput>
        <Button  onPress={addGoalHandler} title='Add Goal' />
      </View>
      <View style={styles.goalsContainer}>
        {courseGoals.map((goal)=> <Text style={styles.texts} key={goal}>{goal}</Text>)}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    backgroundColor: 'beige',
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  inputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
    borderBottomColor: '#cccccc',
    borderBottomWidth: 2,
  },
  textInput: {
    width: '70%',
    borderWidth: 2,
    borderColor: "#cccccc",
    marginRight: 8,
    padding: 13,
  },
  goalsContainer: {
    alignItems: 'center',
    flex: 8,
  },
  texts: {
    fontFamily: 'arial',
    fontSize: '15',
    fontWeight: 'bold',
  },
  toptext: {
    fontSize: '32',
    fontWeight: 'Bold',
    fontStyle: 'normal'
  },
  topContainer: {
    alignItems: 'center',
    flex: 2,
  },
  afterTop: {
    fontStyle: 'italic',
  }


});
