        let data = ''
        function Cal(digit) {
            //document.write(digit)
            data += digit
            document.getElementById('number').value = data
        }

        function Equal(){
            data = eval(data)
            document.getElementById('number').value = data
        }

        function Clear(){
            data = ''
            document.getElementById('number').value = data
        }

        function Del(){
            data = data.slice(0, -1)
            document.getElementById('number').value = data
        }