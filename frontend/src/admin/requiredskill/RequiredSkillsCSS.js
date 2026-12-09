import makeStyles from '@mui/styles/makeStyles'

const useStyles = makeStyles({
    root:{
        width :'100%',
        height : 'auto',
        display : 'flex',
        justifyContent : 'center',
        alignItems : 'flex-start',
        fontFamily:'ubuntu'
    },

    box:{
        width: '100%',
        maxWidth: 650,
        height : 'auto',
        border: '1px solid #e2e8f0',
        borderRadius:8,
        padding:16
    },
    
    helperTextStyle:{
        color: "#d32f2f",
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
        fontWeight: 400,
        fontSize: "0.75rem",
        lineHeight: 1.66,
        letterSpacing: "0.03333em",
        textAlign: "left",
        marginTop: "3px",
        marginBottom: "0",
    },

    roott:{
        width :'100%',
        height : 'auto',
        display : 'flex',
        justifyContent : 'flex-start',
        alignItems : 'flex-start',
        fontFamily:'ubuntu'
    },


    boxx:{
        width: '100%',
        height : 'auto',
        borderRadius:8,
        padding:0
    },
})

export {useStyles}


