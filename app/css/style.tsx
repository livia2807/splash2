import { StyleSheet } from "react-native";
const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection:"column",
    height:500,
    backgroundColor: '#fff',
    marginLeft:8,
    marginTop:8,
    justifyContent: 'center',
  },
  input:{
    padding:10, 
    borderColor:'#ccc',
    borderWidth: 1,
    margin: 10,
    width:350
  },
  btn:{
    width:200
  },

  bt: {
    marginLeft: 85,
    marginTop: 50
  },
  palavra :{
    margin: 20
  },
  sesi: {
    marginLeft: 30
  },
  link:{
    color: 'purple',
    textAlign: 'right',
    marginRight: 40
  }
});

export default styles;